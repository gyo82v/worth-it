import { z } from "zod";
import type {AdvancedPersonalisationFormValues} from "@/types/advancedEvaluation";

// ============================================
// SHARED VALIDATION
// ============================================

const decimalPattern = /^\d+(?:[.,]\d{1,2})?$/;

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
    .refine(
        (value) => decimalPattern.test(value),
        { message: "invalidAmount" }
    )
    .transform(
        (value) => Number(value.replace(",", "."))
    );


// Optional number or explicit answer state.
// Empty string = null.
const optionalNumericAnswerSchema = z.union([
    z.literal("notApplicable"),
    z.literal("unknown"),
    z.string()
        .trim()
        .refine(
            (value) => value === "" || decimalPattern.test(value),
            { message: "invalidAmount" }
        )
        .transform(
            (value) => value === ""
                ? null
                : Number(value.replace(",", "."))
        ),
]);


// Custom financial entries do not support N/A.
// Empty string = null.
const customNumericSchema = z.string()
    .trim()
    .refine(
        (value) => value === "" || decimalPattern.test(value),
        { message: "invalidAmount" }
    )
    .transform(
        (value) => value === ""
            ? null
            : Number(value.replace(",", "."))
    );


// ============================================
// PERSONALISATION
// ============================================

const minimumHourlyEarningsSchema = z.string()
    .trim()
    .refine(
        (value) =>
            value === "" ||
            (
                decimalPattern.test(value) &&
                Number(value.replace(",", ".")) > 0
            ),
        { message: "invalidAmount" }
    )
    .transform(
        (value) => value === ""
            ? null
            : Number(value.replace(",", "."))
    );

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

});


// ============================================
// CAREER
// ============================================

const careerRatingAnswerSchema = z.union([
    ratingSchema,
    z.literal("notApplicable"),
    z.literal("unknown"),
    z.null(),
]);

const academicCreditsSchema = z.union([
    z.literal("yes"),
    z.literal("no"),
    z.literal("notApplicable"),
    z.literal("unknown"),
    z.null(),
]);

const careerSchema = z.object({

    skillDevelopment: careerRatingAnswerSchema,

    networking: careerRatingAnswerSchema,

    academicCredits: academicCreditsSchema,

    curriculumRelevance: careerRatingAnswerSchema,

});


// ============================================
// SATISFACTION
// ============================================

// Satisfaction questions do not all allow N/A.
const satisfactionRatingAnswerSchema = z.union([
    ratingSchema,
    z.literal("unknown"),
    z.null(),
]);

const satisfactionSchema = z.object({

    colleagues: careerRatingAnswerSchema,

    management: careerRatingAnswerSchema,

    workLifeBalance: satisfactionRatingAnswerSchema,

    stressManageability: satisfactionRatingAnswerSchema,

});


// ============================================
// ADDITIONAL FACTORS
// ============================================

const unknownFactorSchema = z.object({
    value: z.literal("unknown"),
});

const paidHolidaysSchema = z.union([

    z.object({
        value: z.string()
            .trim()
            .refine(
                (value) => decimalPattern.test(value),
                { message: "invalidAmount" }
            )
            .transform(
                (value) => Number(value.replace(",", "."))
            ),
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
