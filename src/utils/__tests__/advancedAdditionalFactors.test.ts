
import { prepareAdvancedAdditionalFactorsSummary } from "../advancedEvaluation";

import type {
    AdvancedAdditionalFactorsInput,
} from "@/types/advancedEvaluation";


// ============================================
// TEST DATA
// ============================================

// Creates an empty Additional Factors input.
// Individual tests only change the fields they need.

function createEmptyAdditionalFactors(): AdvancedAdditionalFactorsInput {
    return {
        paidHolidays: null,
        pensionContribution: null,
        healthInsurance: null,
        meals: null,
        accommodation: null,
        relocationAssistance: null,
        contractStability: null,
        customFactors: [],
    };
}


// ============================================
// SUMMARY TESTS
// ============================================

describe("Additional Factors summary", () => {

    it("returns null when no factors are answered", () => {
        const input = createEmptyAdditionalFactors();

        expect(
            prepareAdvancedAdditionalFactorsSummary(input)
        ).toBeNull();
    });


    it("automatically classifies Yes as positive and No as negative", () => {
        const input = createEmptyAdditionalFactors();

        input.paidHolidays = {
            hasPaidHolidays: "yes",
            daysPerMonth: 2,
        };

        input.pensionContribution = {
            hasPensionContribution: "no",
            percentage: null,
        };

        input.healthInsurance = "yes";
        input.meals = "no";

        const summary =
            prepareAdvancedAdditionalFactorsSummary(input);

        expect(summary?.positive.map((factor) => factor.key)).toEqual([
            "paidHolidays",
            "healthInsurance",
        ]);

        expect(summary?.negative.map((factor) => factor.key)).toEqual([
            "pensionContribution",
            "meals",
        ]);
    });


    it("keeps paid holidays and pension valid when numeric details are unknown", () => {
        const input = createEmptyAdditionalFactors();

        input.paidHolidays = {
            hasPaidHolidays: "yes",
            daysPerMonth: null,
        };

        input.pensionContribution = {
            hasPensionContribution: "yes",
            percentage: null,
        };

        const summary =
            prepareAdvancedAdditionalFactorsSummary(input);

        expect(summary?.positive).toEqual([
            {
                id: "paidHolidays",
                key: "paidHolidays",
                value: "yes",
                impact: "positive",
            },
            {
                id: "pensionContribution",
                key: "pensionContribution",
                value: "yes",
                impact: "positive",
            },
        ]);
    });


    it("includes the numeric details when provided", () => {
        const input = createEmptyAdditionalFactors();

        input.paidHolidays = {
            hasPaidHolidays: "yes",
            daysPerMonth: 2.5,
        };

        input.pensionContribution = {
            hasPensionContribution: "yes",
            percentage: 5,
        };

        const summary =
            prepareAdvancedAdditionalFactorsSummary(input);

        expect(summary?.positive).toEqual([
            {
                id: "paidHolidays",
                key: "paidHolidays",
                value: "yes",
                impact: "positive",
                amount: 2.5,
            },
            {
                id: "pensionContribution",
                key: "pensionContribution",
                value: "yes",
                impact: "positive",
                amount: 5,
            },
        ]);
    });


    it("automatically classifies relocation assistance", () => {
        const input = createEmptyAdditionalFactors();

        input.relocationAssistance = "none";

        const summary =
            prepareAdvancedAdditionalFactorsSummary(input);

        expect(summary?.negative.map((factor) => factor.key)).toContain(
            "relocationAssistance"
        );

        input.relocationAssistance = "temporary";

        const updatedSummary =
            prepareAdvancedAdditionalFactorsSummary(input);

        expect(updatedSummary?.positive.map((factor) => factor.key)).toContain(
            "relocationAssistance"
        );
    });


    it("preserves the manually selected contract impact", () => {
        const input = createEmptyAdditionalFactors();

        input.contractStability = {
            value: "fixedTerm",
            impact: "positive",
        };

        const summary =
            prepareAdvancedAdditionalFactorsSummary(input);

        expect(summary?.positive).toContainEqual(
            expect.objectContaining({
                key: "contractStability",
                value: "fixedTerm",
                impact: "positive",
            })
        );
    });


    it("preserves custom factors and their descriptions", () => {
        const input = createEmptyAdditionalFactors();

        input.customFactors = [
            {
                id: "custom-1",
                name: "Flexible working hours",
                impact: "positive",
                description: "The working schedule is flexible.",
            },
            {
                id: "custom-2",
                name: "Long commute",
                impact: "negative",
            },
        ];

        const summary =
            prepareAdvancedAdditionalFactorsSummary(input);

        expect(summary?.positive).toContainEqual(
            expect.objectContaining({
                id: "custom-1",
                key: "custom",
                value: "Flexible working hours",
                impact: "positive",
                description: "The working schedule is flexible.",
            })
        );

        expect(summary?.negative).toContainEqual(
            expect.objectContaining({
                id: "custom-2",
                key: "custom",
                value: "Long commute",
                impact: "negative",
            })
        );
    });


    it("rejects negative holiday days and invalid pension percentages", () => {
        const input = createEmptyAdditionalFactors();

        input.paidHolidays = {
            hasPaidHolidays: "yes",
            daysPerMonth: -2,
        };

        expect(() =>
            prepareAdvancedAdditionalFactorsSummary(input)
        ).toThrow();

        input.paidHolidays = null;

        input.pensionContribution = {
            hasPensionContribution: "yes",
            percentage: 105,
        };

        expect(() =>
            prepareAdvancedAdditionalFactorsSummary(input)
        ).toThrow();
    });

});
