
import { z } from "zod";
import type {
    AdvancedPersonalisationFormValues,
} from "@/types/advancedEvaluation";


// ============================================
// SHARED VALIDATION
// ============================================

const decimalPattern = /^\d+(?:[.,]\d{1,2})?$/;

function isValidDecimal(value: string): boolean {
    return (
        decimalPattern.test(value) &&
        Number.isFinite(Number(value.replace(",", ".")))
    );
}

function parseDecimal(value: string): number {
    return Number(value.replace(",", "."));
}

const ratingSchema = z.union([
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
]);

const impactSchema = z.enum([
    "positive",
    "negative",
]);


// ============================================
// NUMBER CONVERSION
// ============================================

// Required non-negative number.
// Used for base salary and paid working hours.
// Zero is allowed.
const requiredNumberSchema = z.string()
    .trim()
    .min(1, "required")
    .refine(isValidDecimal, {
        message: "invalidAmount",
    })
    .transform(parseDecimal);


// Optional financial number.
// Empty string = zero.
const optionalNumericAnswerSchema = z.string()
    .trim()
    .refine(
        (value) => value === "" || isValidDecimal(value),
        { message: "invalidAmount" }
    )
    .transform((value) =>
        value === "" ? 0 : parseDecimal(value)
    );


// Custom financial entries must be completed.
// The user must remove an entry instead of leaving it empty.
const customNumericSchema = z.string()
    .trim()
    .min(1, "required")
    .refine(isValidDecimal, {
        message: "invalidAmount",
    })
    .transform(parseDecimal);


// ============================================
// PERSONALISATION
// ============================================

const minimumHourlyEarningsSchema = z.string()
    .trim()
    .min(1, "required")
    .refine(isValidDecimal, {
        message: "invalidAmount",
    })
    .refine(
        (value) => parseDecimal(value) > 0,
        { message: "invalidAmount" }
    )
    .transform(parseDecimal);


const personalisationSchema = z.object({

    mainGoal: z.enum([
        "money",
        "careerGrowth",
        "satisfaction",
        "balanced",
    ]),

    currency: z.custom<AdvancedPersonalisationFormValues["currency"]>(
        (value) => typeof value === "string" && value.length > 0
    ),

    minimumHourlyEarnings: minimumHourlyEarningsSchema,

});


// ============================================
// CUSTOM FINANCIAL ENTRIES
// ============================================

const customIncomeEntrySchema = z.object({
    id: z.string().min(1),
    name: z.string().trim().min(1, "required"),
    amount: customNumericSchema,
});

const customExpenseEntrySchema = z.object({
    id: z.string().min(1),
    name: z.string().trim().min(1, "required"),
    amount: customNumericSchema,
});

const customTimeEntrySchema = z.object({
    id: z.string().min(1),
    name: z.string().trim().min(1, "required"),
    hours: customNumericSchema,
});


// ============================================
// FINANCIAL
// ============================================

const financialSchema = z.object({

    period: z.enum([
        "week",
        "month",
        "year",
    ]),

    income: z.object({

        baseSalaryAfterTax: requiredNumberSchema,

        bonuses: optionalNumericAnswerSchema,

        tipsAndCommissions: optionalNumericAnswerSchema,

        customIncome: z.array(customIncomeEntrySchema),

    }),

    expenses: z.object({

        transport: optionalNumericAnswerSchema,

        meals: optionalNumericAnswerSchema,

        uniformAndEquipment: optionalNumericAnswerSchema,

        trainingAndCertifications: optionalNumericAnswerSchema,

        customExpenses: z.array(customExpenseEntrySchema),

    }),

    time: z.object({

        paidWorkingHours: requiredNumberSchema,

        unpaidOvertime: optionalNumericAnswerSchema,

        commuting: optionalNumericAnswerSchema,

        homePreparation: optionalNumericAnswerSchema,

        trainingOutsideWork: optionalNumericAnswerSchema,

        customTime: z.array(customTimeEntrySchema),

    }),

}).superRefine((financial, ctx) => {

    const customTimeHours = financial.time.customTime.reduce(
        (total, entry) => total + entry.hours,
        0
    );

    const totalCommittedHours =
        financial.time.paidWorkingHours +
        financial.time.unpaidOvertime +
        financial.time.commuting +
        financial.time.homePreparation +
        financial.time.trainingOutsideWork +
        customTimeHours;

    if (totalCommittedHours <= 0) {
        ctx.addIssue({
            code: "custom",
            path: ["time", "paidWorkingHours"],
            message: "positiveTotalHours",
        });
    }
});


// ============================================
// CAREER
// ============================================

// "excluded" is a form-only state.
// Zod converts it to null before calculation.
const careerRatingAnswerSchema = z.union([
    ratingSchema,
    z.literal("excluded"),
    z.null(),
]).transform((value) => {
    return typeof value === "number" ? value : null;
});


const academicCreditsSchema = z.union([
    z.literal("yes"),
    z.literal("no"),
    z.literal("excluded"),
    z.null(),
]).transform((value) => {
    return value === "yes" || value === "no"
        ? value
        : null;
});


const careerSchema = z.object({

    skillDevelopment: careerRatingAnswerSchema,

    networking: careerRatingAnswerSchema,

    academicCredits: academicCreditsSchema,

    curriculumRelevance: careerRatingAnswerSchema,

}).superRefine((career, ctx) => {

    const answeredCriteria = [
        career.skillDevelopment,
        career.networking,
        career.academicCredits,
        career.curriculumRelevance,
    ].filter((value) => value !== null).length;

    if (answeredCriteria < 2) {
        ctx.addIssue({
            code: "custom",
            path: ["skillDevelopment"],
            message: "minimumCriteria",
        });
    }
});


// ============================================
// SATISFACTION
// ============================================

const satisfactionRatingAnswerSchema = z.union([
    ratingSchema,
    z.literal("excluded"),
    z.null(),
]).transform((value) => {
    return typeof value === "number" ? value : null;
});


const satisfactionSchema = z.object({

    colleagues: satisfactionRatingAnswerSchema,

    management: satisfactionRatingAnswerSchema,

    workLifeBalance: satisfactionRatingAnswerSchema,

    stressManageability: satisfactionRatingAnswerSchema,

}).superRefine((satisfaction, ctx) => {

    const answeredCriteria = [
        satisfaction.colleagues,
        satisfaction.management,
        satisfaction.workLifeBalance,
        satisfaction.stressManageability,
    ].filter((value) => value !== null).length;

    if (answeredCriteria < 2) {
        ctx.addIssue({
            code: "custom",
            path: ["colleagues"],
            message: "minimumCriteria",
        });
    }
});



 // ============================================
 // ADDITIONAL FACTORS — ANSWER HELPER
 // ============================================

function createAdditionalFactorAnswerSchema<
    T extends z.ZodType
>(valueSchema: T) {

    const answeredFactorSchema = z.object({
        value: valueSchema,
        impact: z.union([
            impactSchema,
            z.null(),
        ]),
    }).transform((answer, ctx) => {

        const parsedAnswer = answer as unknown as {
            value: z.output<T>;
            impact: z.output<typeof impactSchema> | null;
        };

        if (parsedAnswer.impact === null) {
            ctx.addIssue({
                code: "custom",
                path: ["impact"],
                message: "selectImpact",
            });

            return z.NEVER;
        }

        return {
            value: parsedAnswer.value,
            impact: parsedAnswer.impact,
        };
    });

    return z.union([
        answeredFactorSchema,
        z.literal("excluded"),
        z.null(),
    ]).transform((answer) =>
        answer === "excluded" ? null : answer
    );
}


// ============================================
// ADDITIONAL FACTORS — OPTIONAL NUMBERS
// ============================================

// Empty string becomes null.
// Decimal values are allowed, for example 2.33 days/month.

const optionalDetailNumberSchema = z.string()
    .trim()
    .refine(
        (value) => value === "" || isValidDecimal(value),
        { message: "invalidAmount" }
    )
    .transform((value) =>
        value === "" ? null : parseDecimal(value)
    );


// Pension percentage must be between 0 and 100.

const optionalPensionPercentageSchema =
    optionalDetailNumberSchema.refine(
        (value) => value === null || value <= 100,
        { message: "maximumPercentage" }
    );


// ============================================
// ADDITIONAL FACTORS — BASIC OPTIONS
// ============================================

const yesNoValueSchema = z.enum([
    "yes",
    "no",
]);


// ============================================
// ADDITIONAL FACTORS — PAID HOLIDAYS
// ============================================

const paidHolidaysSchema = z.object({

    hasPaidHolidays: yesNoValueSchema.nullable(),

    daysPerMonth: optionalDetailNumberSchema,

}).transform((answer) => {

    // No answer means the factor was left unanswered.
    if (answer.hasPaidHolidays === null) {
        return null;
    }

    return {
        hasPaidHolidays: answer.hasPaidHolidays,

        // Only retain the numeric detail when the answer is Yes.
        daysPerMonth:
            answer.hasPaidHolidays === "yes"
                ? answer.daysPerMonth
                : null,
    };
});


// ============================================
// ADDITIONAL FACTORS — PENSION
// ============================================

const pensionContributionSchema = z.object({

    hasPensionContribution: yesNoValueSchema.nullable(),

    percentage: optionalPensionPercentageSchema,

}).transform((answer) => {

    if (answer.hasPensionContribution === null) {
        return null;
    }

    return {
        hasPensionContribution: answer.hasPensionContribution,

        // Only retain the numeric detail when the answer is Yes.
        percentage:
            answer.hasPensionContribution === "yes"
                ? answer.percentage
                : null,
    };
});


// ============================================
// ADDITIONAL FACTORS — YES / NO
// ============================================

const yesNoFactorSchema = yesNoValueSchema.nullable();


// ============================================
// ADDITIONAL FACTORS — RELOCATION
// ============================================

const relocationAssistanceSchema = z.enum([
    "none",
    "temporary",
    "permanent",
]).nullable();


// ============================================
// ADDITIONAL FACTORS — CONTRACT STABILITY
// ============================================

const contractStabilitySchema =
    createAdditionalFactorAnswerSchema(
        z.enum([
            "permanent",
            "fixedTerm",
            "temporarySeasonal",
            "selfEmployed",
        ])
    );


// ============================================
// CUSTOM ADDITIONAL FACTORS
// ============================================

const customFactorSchema = z.object({

    id: z.string().min(1),

    name: z.string().trim().min(1, "required"),

    // Impact is required before a factor can be saved.
    impact: impactSchema,

    description: z.string(),

}).transform(({ description, ...factor }) => {

    const trimmedDescription = description.trim();

    return {
        ...factor,
        ...(trimmedDescription && {
            description: trimmedDescription,
        }),
    };

});


// ============================================
// ADDITIONAL FACTORS
// ============================================

const additionalFactorsSchema = z.object({

    paidHolidays: paidHolidaysSchema,

    pensionContribution: pensionContributionSchema,

    healthInsurance: yesNoFactorSchema,

    meals: yesNoFactorSchema,

    accommodation: yesNoFactorSchema,

    relocationAssistance: relocationAssistanceSchema,

    contractStability: contractStabilitySchema,

    customFactors: z.array(customFactorSchema),

});



// ============================================
// COMPLETE ADVANCED EVALUATION
// ============================================

export const advancedEvaluationSchema = z.object({

    personalisation: personalisationSchema,

    financial: financialSchema,

    career: careerSchema,

    satisfaction: satisfactionSchema,

    // The section is always present in the form.
    // All factors may remain unanswered.
    additionalFactors: additionalFactorsSchema,

});


// ============================================
// VALIDATED OUTPUT TYPE
// ============================================

export type AdvancedEvaluationSchemaOutput =
    z.output<typeof advancedEvaluationSchema>;


