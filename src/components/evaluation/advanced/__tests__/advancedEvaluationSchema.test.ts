
import { advancedEvaluationSchema } from "../advancedEvaluationSchema";
import { z } from "zod";


// ============================================
// TEST DATA
// ============================================

function createValidValues(): z.input<typeof advancedEvaluationSchema>  {
    return {
        personalisation: {
            mainGoal: "balanced",
            currency: "EUR",
            minimumHourlyEarnings: "10",
        },

        financial: {
            period: "month",

            income: {
                baseSalaryAfterTax: "2000",
                bonuses: "",
                tipsAndCommissions: "",
                customIncome: [],
            },

            expenses: {
                transport: "",
                meals: "",
                uniformAndEquipment: "",
                trainingAndCertifications: "",
                customExpenses: [],
            },

            time: {
                paidWorkingHours: "160",
                unpaidOvertime: "",
                commuting: "",
                homePreparation: "",
                trainingOutsideWork: "",
                customTime: [],
            },
        },

        career: {
            skillDevelopment: 4,
            networking: 3,
            academicCredits: null,
            curriculumRelevance: null,
        },

        satisfaction: {
            colleagues: 4,
            management: 3,
            workLifeBalance: null,
            stressManageability: null,
        },

        additionalFactors: {
    paidHolidays: {
    hasPaidHolidays: null,
    daysPerMonth: "",
},
pensionContribution: {
    hasPensionContribution: null,
    percentage: "",
},
    healthInsurance: null,
    meals: null,
    accommodation: null,
    relocationAssistance: null,
    contractStability: null,
    customFactors: [],
},
    };
}


function expectInvalidAt(
    input: unknown,
    expectedPath: string
) {
    const result = advancedEvaluationSchema.safeParse(input);

    expect(result.success).toBe(false);

    if (result.success) return;

    expect(
        result.error.issues.some(
            (issue) => issue.path.join(".") === expectedPath
        )
    ).toBe(true);
}


// ============================================
// COMPLETE FORM VALIDATION
// ============================================

describe("advancedEvaluationSchema", () => {

    it("accepts a valid evaluation", () => {
        const result = advancedEvaluationSchema.safeParse(
            createValidValues()
        );

        expect(result.success).toBe(true);
    });


    it("accepts an entirely empty Additional Factors section", () => {
        const result = advancedEvaluationSchema.safeParse(
            createValidValues()
        );

        expect(result.success).toBe(true);

        if (!result.success) return;

        expect(result.data.additionalFactors).toEqual({
    paidHolidays: null,
    pensionContribution: null,
    healthInsurance: null,
    meals: null,
    accommodation: null,
    relocationAssistance: null,
    contractStability: null,
    customFactors: [],
});
    });

});


// ============================================
// PERSONALISATION
// ============================================

describe("personalisation validation", () => {

    it("converts the minimum hourly target to a number", () => {
        const result = advancedEvaluationSchema.parse(
            createValidValues()
        );

        expect(result.personalisation.minimumHourlyEarnings).toBe(10);
    });

    it("supports decimal values using a comma", () => {
        const input = createValidValues();

        input.personalisation.minimumHourlyEarnings = "10,50";

        const result = advancedEvaluationSchema.parse(input);

        expect(result.personalisation.minimumHourlyEarnings).toBe(10.5);
    });

    it("requires a minimum hourly target", () => {
        const input = createValidValues();

        input.personalisation.minimumHourlyEarnings = "";

        expectInvalidAt(
            input,
            "personalisation.minimumHourlyEarnings"
        );
    });

    it("rejects a zero target", () => {
        const input = createValidValues();

        input.personalisation.minimumHourlyEarnings = "0";

        expectInvalidAt(
            input,
            "personalisation.minimumHourlyEarnings"
        );
    });

    it("rejects a negative target", () => {
        const input = createValidValues();

        input.personalisation.minimumHourlyEarnings = "-10";

        expectInvalidAt(
            input,
            "personalisation.minimumHourlyEarnings"
        );
    });

});


// ============================================
// FINANCIAL VALIDATION
// ============================================

describe("financial validation", () => {

    it("converts empty optional financial values to zero", () => {
        const result = advancedEvaluationSchema.parse(
            createValidValues()
        );

        expect(result.financial.income.bonuses).toBe(0);
        expect(result.financial.income.tipsAndCommissions).toBe(0);

        expect(result.financial.expenses.transport).toBe(0);
        expect(result.financial.expenses.meals).toBe(0);

        expect(result.financial.time.unpaidOvertime).toBe(0);
        expect(result.financial.time.commuting).toBe(0);
    });


    it("rejects legacy N/A financial values", () => {
    const input = createValidValues();

    input.financial.income.bonuses = "notApplicable";

    expectInvalidAt(
        input,
        "financial.income.bonuses"
    );
});


    it("rejects unknown financial values", () => {
        const input = createValidValues();

        input.financial.expenses.transport = "unknown";

        expectInvalidAt(
            input,
            "financial.expenses.transport"
        );
    });


    it("requires base salary", () => {
        const input = createValidValues();

        input.financial.income.baseSalaryAfterTax = "";

        expectInvalidAt(
            input,
            "financial.income.baseSalaryAfterTax"
        );
    });


    it("requires paid working hours", () => {
        const input = createValidValues();

        input.financial.time.paidWorkingHours = "";

        expectInvalidAt(
            input,
            "financial.time.paidWorkingHours"
        );
    });


    it("rejects zero total committed hours", () => {
        const input = createValidValues();

        input.financial.time.paidWorkingHours = "0";

        expectInvalidAt(
            input,
            "financial.time.paidWorkingHours"
        );
    });


    it("accepts zero paid hours when additional time exists", () => {
        const input = createValidValues();

        input.financial.time.paidWorkingHours = "0";
        input.financial.time.commuting = "10";

        const result = advancedEvaluationSchema.parse(input);

        expect(result.financial.time.paidWorkingHours).toBe(0);
        expect(result.financial.time.commuting).toBe(10);
    });


    it("requires custom income entries to have a name and amount", () => {
        const input = createValidValues();

        input.financial.income.customIncome = [
            {
                id: "custom-1",
                name: "",
                amount: "",
            },
        ];

        const result = advancedEvaluationSchema.safeParse(input);

        expect(result.success).toBe(false);
    });


    it("converts valid custom income amounts to numbers", () => {
        const input = createValidValues();

        input.financial.income.customIncome = [
            {
                id: "custom-1",
                name: "Travel allowance",
                amount: "50",
            },
        ];

        const result = advancedEvaluationSchema.parse(input);

        expect(
            result.financial.income.customIncome[0].amount
        ).toBe(50);
    });

});


// ============================================
// CAREER VALIDATION
// ============================================

describe("Career validation", () => {

    it("requires at least two answered criteria", () => {
        const input = createValidValues();

        input.career = {
            skillDevelopment: 5,
            networking: null,
            academicCredits: null,
            curriculumRelevance: null,
        };

        expectInvalidAt(input, "career.skillDevelopment");
    });


    it("accepts exactly two answered criteria", () => {
        const input = createValidValues();

        input.career = {
            skillDevelopment: 5,
            networking: 3,
            academicCredits: null,
            curriculumRelevance: null,
        };

        const result = advancedEvaluationSchema.safeParse(input);

        expect(result.success).toBe(true);
    });


    it("converts excluded criteria to null", () => {
    const input = createValidValues();

    input.career.skillDevelopment = "excluded";
    input.career.academicCredits = "yes";

    const result = advancedEvaluationSchema.parse(input);

    expect(result.career.skillDevelopment).toBeNull();
    expect(result.career.academicCredits).toBe("yes");
});


    it("does not count excluded criteria towards the minimum", () => {
        const input = createValidValues();

        input.career = {
            skillDevelopment: 5,
            networking: "excluded",
            academicCredits: null,
            curriculumRelevance: null,
        };

        expectInvalidAt(input, "career.skillDevelopment");
    });

});


// ============================================
// SATISFACTION VALIDATION
// ============================================

describe("Satisfaction validation", () => {

    it("requires at least two answered criteria", () => {
        const input = createValidValues();

        input.satisfaction = {
            colleagues: 5,
            management: null,
            workLifeBalance: null,
            stressManageability: null,
        };

        expectInvalidAt(input, "satisfaction.colleagues");
    });


    it("accepts exactly two answered criteria", () => {
        const input = createValidValues();

        input.satisfaction = {
            colleagues: 5,
            management: 3,
            workLifeBalance: null,
            stressManageability: null,
        };

        const result = advancedEvaluationSchema.safeParse(input);

        expect(result.success).toBe(true);
    });


    it("converts excluded criteria to null", () => {
    const input = createValidValues();

    input.satisfaction.colleagues = "excluded";
    input.satisfaction.workLifeBalance = 4;

    const result = advancedEvaluationSchema.parse(input);

    expect(result.satisfaction.colleagues).toBeNull();
    expect(result.satisfaction.workLifeBalance).toBe(4);
});


    it("does not count excluded criteria towards the minimum", () => {
        const input = createValidValues();

        input.satisfaction = {
            colleagues: 5,
            management: "excluded",
            workLifeBalance: null,
            stressManageability: null,
        };

        expectInvalidAt(input, "satisfaction.colleagues");
    });

});

it("accepts an entirely empty Additional Factors section", () => {
    const result = advancedEvaluationSchema.safeParse(
        createValidValues()
    );

    expect(result.success).toBe(true);

    if (!result.success) return;

    expect(result.data.additionalFactors).toEqual({
        paidHolidays: null,
        pensionContribution: null,
        healthInsurance: null,
        meals: null,
        accommodation: null,
        relocationAssistance: null,
        contractStability: null,
        customFactors: [],
    });
});