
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
    "neutral",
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
// Temporary compatibility: N/A = zero.
// Unknown is rejected.
const optionalNumericAnswerSchema = z.string()
    .trim()
    .superRefine((value, ctx) => {

        if (value === "unknown") {
            ctx.addIssue({
                code: "custom",
                message: "invalidAmount",
            });

            return;
        }

        if (
            value !== "" &&
            value !== "notApplicable" &&
            !isValidDecimal(value)
        ) {
            ctx.addIssue({
                code: "custom",
                message: "invalidAmount",
            });
        }
    })
    .transform((value) => {

        if (
            value === "" ||
            value === "notApplicable" ||
            value === "unknown"
        ) {
            return 0;
        }

        return parseDecimal(value);
    });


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

    // All optional time values have already been converted to numbers.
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

    // Total committed time must be greater than zero.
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
// ADDITIONAL FACTORS
// ============================================

// Retained temporarily until Phase 4.
const unknownFactorSchema = z.object({
    value: z.literal("unknown"),
});


const paidHolidaysSchema = z.union([

    z.object({
        value: z.string()
            .trim()
            .refine(isValidDecimal, {
                message: "invalidAmount",
            })
            .transform(parseDecimal),
        impact: impactSchema,
    }),

    unknownFactorSchema,

    z.null(),

]);


const yesNoFactorSchema = z.union([

    z.object({
        value: z.enum(["yes", "no"]),
        impact: impactSchema,
    }),

    unknownFactorSchema,

    z.null(),

]);


const mealsAccommodationSchema = z.union([

    z.object({
        value: z.enum([
            "meals",
            "accommodation",
            "both",
            "neither",
        ]),
        impact: impactSchema,
    }),

    unknownFactorSchema,

    z.null(),

]);


const relocationSchema = z.union([

    z.object({
        value: z.enum([
            "no",
            "temporary",
            "permanent",
        ]),
        impact: impactSchema,
    }),

    unknownFactorSchema,

    z.null(),

]);


const workingArrangementSchema = z.union([

    z.object({
        value: z.enum([
            "onSite",
            "hybrid",
            "remote",
        ]),
        impact: impactSchema,
    }),

    unknownFactorSchema,

    z.null(),

]);


const contractStabilitySchema = z.union([

    z.object({
        value: z.enum([
            "permanent",
            "fixedTerm",
            "temporarySeasonal",
            "selfEmployed",
        ]),
        impact: impactSchema,
    }),

    unknownFactorSchema,

    z.null(),

]);


const customFactorSchema = z.object({

    id: z.string().min(1),

    name: z.string().trim().min(1, "required"),

    impact: impactSchema,

    description: z.string(),

}).transform(({ description, ...factor }) => {

    const trimmedDescription = description.trim();

    return trimmedDescription
        ? { ...factor, description: trimmedDescription }
        : factor;

});


const additionalFactorsSchema = z.object({

    paidHolidays: paidHolidaysSchema,

    parentalLeave: yesNoFactorSchema,

    pensionContribution: yesNoFactorSchema,

    healthInsurance: yesNoFactorSchema,

    mealsAccommodation: mealsAccommodationSchema,

    relocation: relocationSchema,

    workingArrangement: workingArrangementSchema,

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

    // Null means the entire section was skipped.
    additionalFactors: additionalFactorsSchema.nullable(),

});


// ============================================
// VALIDATED OUTPUT TYPE
// ============================================

export type AdvancedEvaluationSchemaOutput =
    z.output<typeof advancedEvaluationSchema>;

