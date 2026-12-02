import { z } from "zod";

import type {
    Rating,
    RatingAnswer,
    OptionalEvaluationArea,
} from "@/types/quickEvaluation";


// ============================================
// FINANCIAL VALIDATION
// ============================================

const decimalPattern = /^\d+(?:[.,]\d{1,2})?$/;

const requiredAmountSchema = z.string()
    .trim()
    .refine(
        (value) => decimalPattern.test(value),
        { message: "invalidAmount" }
    )
    .transform(
        (value) => Number(value.replace(",", "."))
    );

const optionalAmountSchema = z.string()
    .trim()
    .refine(
        (value) => value === "" || decimalPattern.test(value),
        { message: "invalidAmount" }
    )
    .transform(
        (value) => value === ""
            ? 0
            : Number(value.replace(",", "."))
    );

const hoursSchema = z.string()
    .trim()
    .refine(
        (value) =>
            decimalPattern.test(value) &&
            Number(value.replace(",", ".")) > 0,
        { message: "invalidHours" }
    )
    .transform(
        (value) => Number(value.replace(",", "."))
    );


// ============================================
// RATING VALIDATION
// ============================================

// Required rating: 1 to 5.
const requiredRatingSchema = z.union([
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
])
    .nullable()
    .refine(
        (value) => value !== null,
        { message: "required" }
    )
    .transform(
        (value) => value as Rating
    );

// Required rating that also accepts N/A.
const ratingWithNotApplicableSchema = z.union([
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal("notApplicable"),
])
    .nullable()
    .refine(
        (value) => value !== null,
        { message: "required" }
    )
    .transform(
        (value) => value as RatingAnswer
    );


// ============================================
// LEARNING VALIDATION
// ============================================

const learningSchema = z.object({
    skillDevelopment: requiredRatingSchema,
    careerRelevance: requiredRatingSchema,
    networking: requiredRatingSchema,
});


// ============================================
// SATISFACTION VALIDATION
// ============================================

const satisfactionSchema = z.object({
    colleagues: ratingWithNotApplicableSchema,
    management: ratingWithNotApplicableSchema,
    workLifeBalance: requiredRatingSchema,
    stressManageability: requiredRatingSchema,
});


// ============================================
// COMPLETE FORM SCHEMA
// ============================================

const quickEvaluationBaseSchema = z.object({

    financial: z.object({

        period: z.enum(["week", "month", "year"]),

        incomeAfterTax: requiredAmountSchema,

        benefitsValue: optionalAmountSchema,

        jobExpenses: optionalAmountSchema,

        totalCommittedHours: hoursSchema,

    }),

    learning: learningSchema.optional(),

    satisfaction: satisfactionSchema.optional(),

});


// Output type after Zod transformations.
export type QuickEvaluationFormOutput =
    z.output<typeof quickEvaluationBaseSchema>;


// ============================================
// CONDITIONAL VALIDATION
// ============================================

export function createQuickEvaluationSchema(
    includedOptionalAreas: readonly OptionalEvaluationArea[]
) {

    return quickEvaluationBaseSchema.superRefine((values, ctx) => {

        if (
            includedOptionalAreas.includes("learning") &&
            !values.learning
        ) {
            ctx.addIssue({
                code: "custom",
                path: ["learning"],
                message: "Learning input is required.",
            });
        }

        if (
            includedOptionalAreas.includes("satisfaction") &&
            !values.satisfaction
        ) {
            ctx.addIssue({
                code: "custom",
                path: ["satisfaction"],
                message: "Satisfaction input is required.",
            });
        }

    });
}