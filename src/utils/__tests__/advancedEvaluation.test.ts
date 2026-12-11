
import {
    validateAdvancedNonNegativeNumber,
    resolveAdvancedNumericAnswer,
    sumAdvancedNumericAnswers,
    calculateAdvancedIncome,
    calculateAdvancedExpenses,
    calculateAdvancedCommittedHours,
    calculateAdvancedFinancialAreaResult,
    calculateAdvancedCareerAreaResult,
    calculateAdvancedSatisfactionAreaResult,
    calculateAdvancedEvaluationWeights,
    calculateAdvancedOverallScore,
    calculateAdvancedEvaluationVerdict,
    ADVANCED_EVALUATION_VERDICT_THRESHOLDS,
    prepareAdvancedAdditionalFactorsSummary,
    calculateAdvancedEvaluationResult,
} from "../advancedEvaluation";
import type {
    AdvancedEvaluationInput,
} from "@/types/advancedEvaluation";


// ============================================
// VALIDATION
// ============================================

describe("validateAdvancedNonNegativeNumber", () => {

    it("accepts positive numbers", () => {
        expect(() =>
            validateAdvancedNonNegativeNumber(100, "Income")
        ).not.toThrow();
    });

    it("accepts zero", () => {
        expect(() =>
            validateAdvancedNonNegativeNumber(0, "Income")
        ).not.toThrow();
    });

    it("rejects negative numbers", () => {
        expect(() =>
            validateAdvancedNonNegativeNumber(-10, "Income")
        ).toThrow("Income must be a valid non-negative number.");
    });

    it("rejects NaN", () => {
        expect(() =>
            validateAdvancedNonNegativeNumber(NaN, "Income")
        ).toThrow();
    });

    it("rejects Infinity", () => {
        expect(() =>
            validateAdvancedNonNegativeNumber(Infinity, "Income")
        ).toThrow();
    });
});



// ============================================
// NUMERIC ANSWER RESOLUTION
// ============================================

describe("resolveAdvancedNumericAnswer", () => {

    it("returns numeric values unchanged", () => {
        expect(resolveAdvancedNumericAnswer(100)).toBe(100);
    });

    it("accepts zero", () => {
        expect(resolveAdvancedNumericAnswer(0)).toBe(0);
    });

    it("rejects negative values", () => {
        expect(() => resolveAdvancedNumericAnswer(-10)).toThrow();
    });

    it("rejects NaN", () => {
        expect(() => resolveAdvancedNumericAnswer(NaN)).toThrow();
    });

    it("rejects Infinity", () => {
        expect(() => resolveAdvancedNumericAnswer(Infinity)).toThrow();
    });
});


// ============================================
// NUMERIC ANSWER SUMMATION
// ============================================

describe("sumAdvancedNumericAnswers", () => {

    it("calculates the sum of numeric values", () => {
        expect(sumAdvancedNumericAnswers([100, 50, 25])).toBe(175);
    });

    it("includes zero values", () => {
        expect(sumAdvancedNumericAnswers([100, 0, 50])).toBe(150);
    });

    it("returns zero for an empty array", () => {
        expect(sumAdvancedNumericAnswers([])).toBe(0);
    });

    it("rejects negative values", () => {
        expect(() => sumAdvancedNumericAnswers([100, -10])).toThrow();
    });

    it("rejects invalid numbers", () => {
        expect(() => sumAdvancedNumericAnswers([100, NaN])).toThrow();
    });
});




// ============================================
// INCOME CALCULATION
// ============================================

describe("calculateAdvancedIncome", () => {

    const baseInput = {
        baseSalaryAfterTax: 2000,
        bonuses: 100,
        tipsAndCommissions: 50,
        customIncome: [],
    };

    it("calculates total income correctly", () => {
        expect(calculateAdvancedIncome(baseInput)).toBe(2150);
    });

    it("includes custom income entries", () => {
        expect(calculateAdvancedIncome({
            ...baseInput,
            customIncome: [
                { id: "1", name: "Travel allowance", amount: 50 },
                { id: "2", name: "Extra payment", amount: 100 },
            ],
        })).toBe(2300);
    });

    it("accepts zero base salary", () => {
        expect(calculateAdvancedIncome({
            ...baseInput,
            baseSalaryAfterTax: 0,
        })).toBe(150);
    });

    it("accepts zero optional values", () => {
        expect(calculateAdvancedIncome({
            ...baseInput,
            bonuses: 0,
            tipsAndCommissions: 0,
        })).toBe(2000);
    });

    it("calculates income when all optional values are zero", () => {
        expect(calculateAdvancedIncome({
            ...baseInput,
            bonuses: 0,
            tipsAndCommissions: 0,
            customIncome: [],
        })).toBe(2000);
    });

    it("rejects negative base salary", () => {
        expect(() => calculateAdvancedIncome({
            ...baseInput,
            baseSalaryAfterTax: -100,
        })).toThrow();
    });

    it("rejects negative additional income", () => {
        expect(() => calculateAdvancedIncome({
            ...baseInput,
            bonuses: -100,
        })).toThrow();
    });

    it("rejects negative custom income", () => {
        expect(() => calculateAdvancedIncome({
            ...baseInput,
            customIncome: [
                { id: "1", name: "Extra payment", amount: -50 },
            ],
        })).toThrow();
    });
});


// ============================================
// EXPENSES CALCULATION
// ============================================

describe("calculateAdvancedExpenses", () => {

    const baseInput = {
        transport: 100,
        meals: 80,
        uniformAndEquipment: 20,
        trainingAndCertifications: 0,
        customExpenses: [],
    };

    it("calculates total expenses correctly", () => {
        expect(calculateAdvancedExpenses(baseInput)).toBe(200);
    });

    it("includes custom expense entries", () => {
        expect(calculateAdvancedExpenses({
            ...baseInput,
            customExpenses: [
                { id: "1", name: "Parking", amount: 40 },
                { id: "2", name: "Professional insurance", amount: 30 },
            ],
        })).toBe(270);
    });

    it("accepts zero expenses", () => {
        expect(calculateAdvancedExpenses({
            transport: 0,
            meals: 0,
            uniformAndEquipment: 0,
            trainingAndCertifications: 0,
            customExpenses: [],
        })).toBe(0);
    });

    it("calculates expenses when all optional values are zero", () => {
        expect(calculateAdvancedExpenses({
            transport: 0,
            meals: 0,
            uniformAndEquipment: 0,
            trainingAndCertifications: 0,
            customExpenses: [],
        })).toBe(0);
    });

    it("rejects negative expenses", () => {
        expect(() => calculateAdvancedExpenses({
            ...baseInput,
            transport: -50,
        })).toThrow();
    });

    it("rejects negative custom expenses", () => {
        expect(() => calculateAdvancedExpenses({
            ...baseInput,
            customExpenses: [
                { id: "1", name: "Parking", amount: -20 },
            ],
        })).toThrow();
    });
});


// ============================================
// TIME CALCULATION
// ============================================

describe("calculateAdvancedCommittedHours", () => {

    const baseInput = {
        paidWorkingHours: 160,
        unpaidOvertime: 10,
        commuting: 20,
        homePreparation: 5,
        trainingOutsideWork: 5,
        customTime: [],
    };

    it("calculates total committed hours correctly", () => {
        expect(calculateAdvancedCommittedHours(baseInput)).toBe(200);
    });

    it("includes custom time entries", () => {
        expect(calculateAdvancedCommittedHours({
            ...baseInput,
            customTime: [
                { id: "1", name: "Extra preparation", hours: 3 },
                { id: "2", name: "Additional meetings", hours: 2 },
            ],
        })).toBe(205);
    });

    it("accepts zero paid working hours when other time exists", () => {
        expect(calculateAdvancedCommittedHours({
            ...baseInput,
            paidWorkingHours: 0,
        })).toBe(40);
    });

    it("accepts zero additional time", () => {
        expect(calculateAdvancedCommittedHours({
            ...baseInput,
            unpaidOvertime: 0,
            commuting: 0,
            homePreparation: 0,
            trainingOutsideWork: 0,
        })).toBe(160);
    });

    it("calculates hours when all optional time values are zero", () => {
        expect(calculateAdvancedCommittedHours({
            paidWorkingHours: 160,
            unpaidOvertime: 0,
            commuting: 0,
            homePreparation: 0,
            trainingOutsideWork: 0,
            customTime: [],
        })).toBe(160);
    });

    it("rejects negative paid working hours", () => {
        expect(() => calculateAdvancedCommittedHours({
            ...baseInput,
            paidWorkingHours: -10,
        })).toThrow();
    });

    it("rejects negative additional time", () => {
        expect(() => calculateAdvancedCommittedHours({
            ...baseInput,
            commuting: -5,
        })).toThrow();
    });

    it("rejects negative custom time", () => {
        expect(() => calculateAdvancedCommittedHours({
            ...baseInput,
            customTime: [
                { id: "1", name: "Extra preparation", hours: -2 },
            ],
        })).toThrow();
    });

    it("rejects zero total committed hours", () => {
        expect(() => calculateAdvancedCommittedHours({
            paidWorkingHours: 0,
            unpaidOvertime: 0,
            commuting: 0,
            homePreparation: 0,
            trainingOutsideWork: 0,
            customTime: [],
        })).toThrow("Total committed hours must be greater than zero.");
    });
});



// ============================================
// COMPLETE FINANCIAL AREA CALCULATION
// ============================================

describe("calculateAdvancedFinancialAreaResult", () => {

    const baseInput = {
        period: "month" as const,

        income: {
            baseSalaryAfterTax: 2000,
            bonuses: 100,
            tipsAndCommissions: 50,
            customIncome: [],
        },

        expenses: {
            transport: 100,
            meals: 80,
            uniformAndEquipment: 20,
            trainingAndCertifications: 0,
            customExpenses: [],
        },

        time: {
            paidWorkingHours: 160,
            unpaidOvertime: 10,
            commuting: 20,
            homePreparation: 5,
            trainingOutsideWork: 5,
            customTime: [],
        },
    };

    it("calculates the complete financial result", () => {
        const result = calculateAdvancedFinancialAreaResult(
            baseInput,
            12
        );

        expect(result).toEqual({
            totalIncomeAfterTax: 2150,
            totalJobExpenses: 200,
            netEarningsAfterJobExpenses: 1950,
            totalCommittedHours: 200,
            effectiveHourlyEarnings: 9.75,
            financialScore: 40.625,
            financialRequirementMet: false,
        });
    });

    it("marks the financial requirement as met", () => {
        const result = calculateAdvancedFinancialAreaResult(
            baseInput,
            8
        );

        expect(result.financialRequirementMet).toBe(true);
        expect(result.financialScore).toBeCloseTo(60.9375);
    });

    it("caps the financial score at 100", () => {
        const result = calculateAdvancedFinancialAreaResult(
            baseInput,
            4
        );

        expect(result.financialScore).toBe(100);
        expect(result.financialRequirementMet).toBe(true);
    });

    it("returns zero financial score for negative net earnings", () => {
        const result = calculateAdvancedFinancialAreaResult(
            {
                ...baseInput,
                income: {
                    ...baseInput.income,
                    baseSalaryAfterTax: 100,
                    bonuses: 0,
                    tipsAndCommissions: 0,
                },
                expenses: {
                    ...baseInput.expenses,
                    transport: 200,
                },
            },
            10
        );

        expect(result.netEarningsAfterJobExpenses).toBe(-200);
        expect(result.effectiveHourlyEarnings).toBe(-1);
        expect(result.financialScore).toBe(0);
        expect(result.financialRequirementMet).toBe(false);
    });

    it("calculates the financial result when optional values are zero", () => {
        const result = calculateAdvancedFinancialAreaResult(
            {
                ...baseInput,
                income: {
                    ...baseInput.income,
                    bonuses: 0,
                    tipsAndCommissions: 0,
                },
                expenses: {
                    transport: 0,
                    meals: 0,
                    uniformAndEquipment: 0,
                    trainingAndCertifications: 0,
                    customExpenses: [],
                },
                time: {
                    paidWorkingHours: 160,
                    unpaidOvertime: 0,
                    commuting: 0,
                    homePreparation: 0,
                    trainingOutsideWork: 0,
                    customTime: [],
                },
            },
            10
        );

        expect(result.totalIncomeAfterTax).toBe(2000);
        expect(result.totalJobExpenses).toBe(0);
        expect(result.totalCommittedHours).toBe(160);
        expect(result.effectiveHourlyEarnings).toBe(12.5);
        expect(result.financialScore).toBe(62.5);
        expect(result.financialRequirementMet).toBe(true);
    });

    it("rejects zero financial target", () => {
        expect(() =>
            calculateAdvancedFinancialAreaResult(baseInput, 0)
        ).toThrow("Minimum hourly earnings must be greater than zero.");
    });

    it("rejects a negative financial target", () => {
        expect(() =>
            calculateAdvancedFinancialAreaResult(baseInput, -10)
        ).toThrow();
    });

    it("rejects an infinite financial target", () => {
        expect(() =>
            calculateAdvancedFinancialAreaResult(baseInput, Infinity)
        ).toThrow();
    });

    it("rejects zero total committed hours", () => {
        expect(() =>
            calculateAdvancedFinancialAreaResult(
                {
                    ...baseInput,
                    time: {
                        paidWorkingHours: 0,
                        unpaidOvertime: 0,
                        commuting: 0,
                        homePreparation: 0,
                        trainingOutsideWork: 0,
                        customTime: [],
                    },
                },
                12
            )
        ).toThrow("Total committed hours must be greater than zero.");
    });
});




// ============================================
// CAREER SCORING
// ============================================

describe("calculateAdvancedCareerAreaResult", () => {

    const baseInput = {
        skillDevelopment: 4 as const,
        networking: 3 as const,
        academicCredits: "yes" as const,
        curriculumRelevance: 5 as const,
    };

    it("calculates the average Career score", () => {
        const result = calculateAdvancedCareerAreaResult(baseInput);

        expect(result).toEqual({
            score: 81.25,
            scoredCriteria: 4,
        });
    });

    it("converts rating 1 to zero", () => {
        const result = calculateAdvancedCareerAreaResult({
            ...baseInput,
            skillDevelopment: 1,
        });

        expect(result.score).toBeCloseTo(62.5);
        expect(result.scoredCriteria).toBe(4);
    });

    it("scores academic credits Yes as 100", () => {
        const result = calculateAdvancedCareerAreaResult({
            skillDevelopment: 5,
            networking: null,
            academicCredits: "yes",
            curriculumRelevance: null,
        });

        expect(result.score).toBe(100);
        expect(result.scoredCriteria).toBe(2);
    });

    it("scores academic credits No as zero", () => {
        const result = calculateAdvancedCareerAreaResult({
            skillDevelopment: 5,
            networking: null,
            academicCredits: "no",
            curriculumRelevance: null,
        });

        expect(result.score).toBe(50);
        expect(result.scoredCriteria).toBe(2);
    });

    it("excludes unanswered criteria from the average", () => {
        const result = calculateAdvancedCareerAreaResult({
            ...baseInput,
            skillDevelopment: null,
            networking: 4,
            curriculumRelevance: null,
        });

        // Networking = 75, Academic credits = 100.
        expect(result.score).toBe(87.5);
        expect(result.scoredCriteria).toBe(2);
    });

    it("returns no score when only one criterion is answered", () => {
        const result = calculateAdvancedCareerAreaResult({
            skillDevelopment: 5,
            networking: null,
            academicCredits: null,
            curriculumRelevance: null,
        });

        expect(result).toEqual({
            score: null,
            scoredCriteria: 1,
        });
    });

    it("returns no score when no criteria are answered", () => {
        const result = calculateAdvancedCareerAreaResult({
            skillDevelopment: null,
            networking: null,
            academicCredits: null,
            curriculumRelevance: null,
        });

        expect(result).toEqual({
            score: null,
            scoredCriteria: 0,
        });
    });

    it("rejects invalid ratings", () => {
        expect(() =>
            calculateAdvancedCareerAreaResult({
                ...baseInput,
                skillDevelopment: 6 as never,
            })
        ).toThrow("Invalid evaluation rating.");
    });
});


// ============================================
// SATISFACTION SCORING
// ============================================

describe("calculateAdvancedSatisfactionAreaResult", () => {

    const baseInput = {
        colleagues: 4 as const,
        management: 5 as const,
        workLifeBalance: 3 as const,
        stressManageability: 2 as const,
    };

    it("calculates the average Satisfaction score", () => {
        const result =
            calculateAdvancedSatisfactionAreaResult(baseInput);

        expect(result).toEqual({
            score: 62.5,
            scoredCriteria: 4,
        });
    });

    it("excludes unanswered criteria from the average", () => {
        const result =
            calculateAdvancedSatisfactionAreaResult({
                ...baseInput,
                colleagues: null,
                management: null,
            });

        expect(result).toEqual({
            score: 37.5,
            scoredCriteria: 2,
        });
    });

    it("returns no score when only one criterion is answered", () => {
        const result =
            calculateAdvancedSatisfactionAreaResult({
                colleagues: 5,
                management: null,
                workLifeBalance: null,
                stressManageability: null,
            });

        expect(result).toEqual({
            score: null,
            scoredCriteria: 1,
        });
    });

    it("returns no score when no criteria are answered", () => {
        const result =
            calculateAdvancedSatisfactionAreaResult({
                colleagues: null,
                management: null,
                workLifeBalance: null,
                stressManageability: null,
            });

        expect(result).toEqual({
            score: null,
            scoredCriteria: 0,
        });
    });

    it("converts rating 1 to zero", () => {
        const result =
            calculateAdvancedSatisfactionAreaResult({
                colleagues: 1,
                management: 1,
                workLifeBalance: 1,
                stressManageability: 1,
            });

        expect(result.score).toBe(0);
    });

    it("converts rating 5 to 100", () => {
        const result =
            calculateAdvancedSatisfactionAreaResult({
                colleagues: 5,
                management: 5,
                workLifeBalance: 5,
                stressManageability: 5,
            });

        expect(result.score).toBe(100);
    });

    it("rejects invalid ratings", () => {
        expect(() =>
            calculateAdvancedSatisfactionAreaResult({
                ...baseInput,
                colleagues: 6 as never,
            })
        ).toThrow("Invalid evaluation rating.");
    });
});


// ============================================
// ADVANCED EVALUATION — PRIORITY WEIGHTS
// ============================================

describe("calculateAdvancedEvaluationWeights", () => {

    it("calculates Money priorities", () => {
        expect(
            calculateAdvancedEvaluationWeights("money")
        ).toEqual({
            financial: 60,
            career: 20,
            satisfaction: 20,
        });
    });

    it("calculates Career growth priorities", () => {
        expect(
            calculateAdvancedEvaluationWeights("careerGrowth")
        ).toEqual({
            financial: 20,
            career: 60,
            satisfaction: 20,
        });
    });

    it("calculates Satisfaction priorities", () => {
        expect(
            calculateAdvancedEvaluationWeights("satisfaction")
        ).toEqual({
            financial: 20,
            career: 20,
            satisfaction: 60,
        });
    });

    it("calculates Balanced priorities", () => {
        expect(
            calculateAdvancedEvaluationWeights("balanced")
        ).toEqual({
            financial: 33.3,
            career: 33.3,
            satisfaction: 33.4,
        });
    });

    it("ensures all weights total exactly 100", () => {

        const goals = [
            "money",
            "careerGrowth",
            "satisfaction",
            "balanced",
        ] as const;

        goals.forEach((goal) => {

            const weights =
                calculateAdvancedEvaluationWeights(goal);

            const total =
                weights.financial +
                weights.career +
                weights.satisfaction;

            expect(total).toBe(100);
        });
    });

    it("rejects an invalid goal", () => {
        expect(() =>
            calculateAdvancedEvaluationWeights(
                "invalid" as never
            )
        ).toThrow("Invalid evaluation goal.");
    });
});


// ============================================
// OVERALL SCORE CALCULATION
// ============================================

describe("calculateAdvancedOverallScore", () => {

    const baseAreaResults = {
        financial: {
            totalIncomeAfterTax: 2000,
            totalJobExpenses: 200,
            netEarningsAfterJobExpenses: 1800,
            totalCommittedHours: 160,
            effectiveHourlyEarnings: 11.25,
            financialScore: 40,
            financialRequirementMet: false,
        },
        career: {
            score: 80,
            scoredCriteria: 3,
        },
        satisfaction: {
            score: 60,
            scoredCriteria: 4,
        },
    };

    const moneyWeights = {
        financial: 60,
        career: 20,
        satisfaction: 20,
    };

    it("calculates the weighted overall score", () => {
        expect(
            calculateAdvancedOverallScore(
                baseAreaResults,
                moneyWeights
            )
        ).toBe(52);
    });

    it("uses Career growth weights correctly", () => {
        expect(
            calculateAdvancedOverallScore(
                baseAreaResults,
                {
                    financial: 20,
                    career: 60,
                    satisfaction: 20,
                }
            )
        ).toBe(68);
    });

    it("uses Balanced weights correctly", () => {
        expect(
            calculateAdvancedOverallScore(
                baseAreaResults,
                {
                    financial: 33.3,
                    career: 33.3,
                    satisfaction: 33.4,
                }
            )
        ).toBe(60);
    });

    it("returns zero when all area scores are zero", () => {
        const results = {
            ...baseAreaResults,
            financial: {
                ...baseAreaResults.financial,
                financialScore: 0,
            },
            career: {
                score: 0,
                scoredCriteria: 4,
            },
            satisfaction: {
                score: 0,
                scoredCriteria: 4,
            },
        };

        expect(
            calculateAdvancedOverallScore(
                results,
                moneyWeights
            )
        ).toBe(0);
    });

    it("returns 100 when all area scores are 100", () => {
        const results = {
            ...baseAreaResults,
            financial: {
                ...baseAreaResults.financial,
                financialScore: 100,
            },
            career: {
                score: 100,
                scoredCriteria: 4,
            },
            satisfaction: {
                score: 100,
                scoredCriteria: 4,
            },
        };

        expect(
            calculateAdvancedOverallScore(
                results,
                moneyWeights
            )
        ).toBe(100);
    });

    it("returns null when Career score is unavailable", () => {
        const results = {
            ...baseAreaResults,
            career: {
                score: null,
                scoredCriteria: 0,
            },
        };

        expect(
            calculateAdvancedOverallScore(
                results,
                moneyWeights
            )
        ).toBeNull();
    });

    it("returns null when Satisfaction score is unavailable", () => {
        const results = {
            ...baseAreaResults,
            satisfaction: {
                score: null,
                scoredCriteria: 0,
            },
        };

        expect(
            calculateAdvancedOverallScore(
                results,
                moneyWeights
            )
        ).toBeNull();
    });

    it("does not apply the financial requirement override", () => {
        // The financial requirement is false,
        // but the overall numerical score is still calculated.
        expect(baseAreaResults.financial.financialRequirementMet).toBe(false);

        expect(
            calculateAdvancedOverallScore(
                baseAreaResults,
                moneyWeights
            )
        ).toBe(52);
    });

    it("rejects weights that do not total 100", () => {
        expect(() =>
            calculateAdvancedOverallScore(
                baseAreaResults,
                {
                    financial: 50,
                    career: 20,
                    satisfaction: 20,
                }
            )
        ).toThrow("Evaluation weights must total 100%.");
    });

    it("rejects a zero area weight", () => {
        expect(() =>
            calculateAdvancedOverallScore(
                baseAreaResults,
                {
                    financial: 0,
                    career: 50,
                    satisfaction: 50,
                }
            )
        ).toThrow();
    });

    it("rejects area scores greater than 100", () => {
        const results = {
            ...baseAreaResults,
            career: {
                score: 110,
                scoredCriteria: 4,
            },
        };

        expect(() =>
            calculateAdvancedOverallScore(
                results,
                moneyWeights
            )
        ).toThrow("Area scores cannot exceed 100.");
    });
});


// ============================================
// FINAL VERDICT CALCULATION
// ============================================

describe("calculateAdvancedEvaluationVerdict", () => {

    it("returns notWorthIt below 20", () => {
        expect(
            calculateAdvancedEvaluationVerdict(
                19.99, true, "balanced"
            )
        ).toBe("notWorthIt");
    });

    it("returns probablyNotWorthIt from 20", () => {
        expect(
            calculateAdvancedEvaluationVerdict(
                20, true, "balanced"
            )
        ).toBe("probablyNotWorthIt");
    });

    it("returns mixed from 40", () => {
        expect(
            calculateAdvancedEvaluationVerdict(
                40, true, "balanced"
            )
        ).toBe("mixed");
    });

    it("returns worthIt from 60", () => {
        expect(
            calculateAdvancedEvaluationVerdict(
                60, true, "balanced"
            )
        ).toBe("worthIt");
    });

    it("returns definitelyWorthIt from 80", () => {
        expect(
            calculateAdvancedEvaluationVerdict(
                80, true, "balanced"
            )
        ).toBe("definitelyWorthIt");
    });

    it("returns definitelyWorthIt at 100", () => {
        expect(
            calculateAdvancedEvaluationVerdict(
                100, true, "balanced"
            )
        ).toBe("definitelyWorthIt");
    });


    // FINANCIAL THRESHOLD OVERRIDE

    it.each([
        "money",
        "satisfaction",
        "balanced",
    ] as const)(
        "overrides the score when %s is the priority and the financial requirement is not met",
        (goal) => {
            expect(
                calculateAdvancedEvaluationVerdict(
                    90,
                    false,
                    goal
                )
            ).toBe("notWorthIt");
        }
    );

    it("does not override the verdict for Career growth", () => {
        expect(
            calculateAdvancedEvaluationVerdict(
                90,
                false,
                "careerGrowth"
            )
        ).toBe("definitelyWorthIt");
    });

    it("preserves the numerical verdict when the financial requirement is met", () => {
        expect(
            calculateAdvancedEvaluationVerdict(
                75,
                true,
                "money"
            )
        ).toBe("worthIt");
    });

    it("returns null when the score is unavailable and the financial requirement is met", () => {
    expect(
        calculateAdvancedEvaluationVerdict(
            null,
            true,
            "balanced"
        )
    ).toBeNull();
});

    it("returns notWorthIt when the financial requirement fails even if the overall score is unavailable", () => {
        expect(
            calculateAdvancedEvaluationVerdict(
                null,
                false,
                "balanced"
            )
        ).toBe("notWorthIt");
    });


    // UNAVAILABLE SCORE

    it("returns null when the score is unavailable and no override applies", () => {
        expect(
            calculateAdvancedEvaluationVerdict(
                null,
                true,
                "balanced"
            )
        ).toBeNull();
    });

    it("returns null for unavailable Career growth score", () => {
        expect(
            calculateAdvancedEvaluationVerdict(
                null,
                false,
                "careerGrowth"
            )
        ).toBeNull();
    });


    // INVALID SCORES

    it("rejects negative scores", () => {
        expect(() =>
            calculateAdvancedEvaluationVerdict(
                -10, true, "balanced"
            )
        ).toThrow();
    });

    it("rejects scores greater than 100", () => {
        expect(() =>
            calculateAdvancedEvaluationVerdict(
                101, true, "balanced"
            )
        ).toThrow("Overall score cannot exceed 100.");
    });

    it("rejects NaN scores", () => {
        expect(() =>
            calculateAdvancedEvaluationVerdict(
                NaN, true, "balanced"
            )
        ).toThrow();
    });

    it("rejects infinite scores", () => {
        expect(() =>
            calculateAdvancedEvaluationVerdict(
                Infinity, true, "balanced"
            )
        ).toThrow();
    });

    it("exposes the expected verdict thresholds", () => {
        expect(
            ADVANCED_EVALUATION_VERDICT_THRESHOLDS
        ).toEqual({
            notWorthIt: 20,
            probablyNotWorthIt: 40,
            mixed: 60,
            worthIt: 80,
        });
    });
});


// ============================================
// ADDITIONAL FACTORS — SUMMARY PREPARATION
// ============================================

describe("prepareAdvancedAdditionalFactorsSummary", () => {

    const baseInput = {
        paidHolidays: {
            value: 30,
            impact: "positive" as const,
        },

        parentalLeave: {
            value: "yes" as const,
            impact: "positive" as const,
        },

        pensionContribution: {
            value: "unknown" as const,
        },

        healthInsurance: null,

        mealsAccommodation: {
            value: "both" as const,
            impact: "neutral" as const,
        },

        relocation: {
            value: "permanent" as const,
            impact: "negative" as const,
        },

        workingArrangement: {
            value: "hybrid" as const,
            impact: "positive" as const,
        },

        contractStability: {
            value: "fixedTerm" as const,
            impact: "negative" as const,
        },

        customFactors: [],
    };


    it("groups predefined factors by impact", () => {
        const result =
            prepareAdvancedAdditionalFactorsSummary(baseInput);

        expect(result).toEqual({
            positive: [
                {
                    id: "paidHolidays",
                    key: "paidHolidays",
                    value: 30,
                    impact: "positive",
                },
                {
                    id: "parentalLeave",
                    key: "parentalLeave",
                    value: "yes",
                    impact: "positive",
                },
                {
                    id: "workingArrangement",
                    key: "workingArrangement",
                    value: "hybrid",
                    impact: "positive",
                },
            ],

            negative: [
                {
                    id: "relocation",
                    key: "relocation",
                    value: "permanent",
                    impact: "negative",
                },
                {
                    id: "contractStability",
                    key: "contractStability",
                    value: "fixedTerm",
                    impact: "negative",
                },
            ],

            neutral: [
                {
                    id: "mealsAccommodation",
                    key: "mealsAccommodation",
                    value: "both",
                    impact: "neutral",
                },
            ],

            unknown: [
                {
                    key: "pensionContribution",
                },
            ],
        });
    });


    it("returns null when the entire section was skipped", () => {
        expect(
            prepareAdvancedAdditionalFactorsSummary(null)
        ).toBeNull();
    });


    it("omits unanswered fields", () => {
        const result =
            prepareAdvancedAdditionalFactorsSummary({
                ...baseInput,
                paidHolidays: null,
                parentalLeave: null,
                pensionContribution: null,
                healthInsurance: null,
                mealsAccommodation: null,
                relocation: null,
                workingArrangement: null,
                contractStability: null,
            });

        expect(result).toEqual({
            positive: [],
            negative: [],
            neutral: [],
            unknown: [],
        });
    });


    it("includes custom positive factors", () => {
        const result =
            prepareAdvancedAdditionalFactorsSummary({
                ...baseInput,
                customFactors: [
                    {
                        id: "custom-1",
                        name: "Flexible working hours",
                        impact: "positive",
                    },
                ],
            });

        expect(result?.positive).toContainEqual({
            id: "custom-1",
            key: "custom",
            value: "Flexible working hours",
            impact: "positive",
        });
    });


    it("includes custom negative factors", () => {
        const result =
            prepareAdvancedAdditionalFactorsSummary({
                ...baseInput,
                customFactors: [
                    {
                        id: "custom-2",
                        name: "Frequent business trips",
                        impact: "negative",
                        description: "Frequent travel required.",
                    },
                ],
            });

        expect(result?.negative).toContainEqual({
            id: "custom-2",
            key: "custom",
            value: "Frequent business trips",
            impact: "negative",
            description: "Frequent travel required.",
        });
    });


    it("includes custom neutral factors", () => {
        const result =
            prepareAdvancedAdditionalFactorsSummary({
                ...baseInput,
                customFactors: [
                    {
                        id: "custom-3",
                        name: "Company uniform",
                        impact: "neutral",
                        description: "",
                    },
                ],
            });

        expect(result?.neutral).toContainEqual({
            id: "custom-3",
            key: "custom",
            value: "Company uniform",
            impact: "neutral",
            description: "",
        });
    });


    it("supports multiple custom factors", () => {
        const result =
            prepareAdvancedAdditionalFactorsSummary({
                ...baseInput,
                customFactors: [
                    {
                        id: "custom-1",
                        name: "Flexible hours",
                        impact: "positive",
                    },
                    {
                        id: "custom-2",
                        name: "Frequent travel",
                        impact: "negative",
                    },
                    {
                        id: "custom-3",
                        name: "Uniform provided",
                        impact: "neutral",
                    },
                ],
            });

        expect(result?.positive).toHaveLength(4);
        expect(result?.negative).toHaveLength(3);
        expect(result?.neutral).toHaveLength(2);
    });


    it("rejects negative paid holidays", () => {
        expect(() =>
            prepareAdvancedAdditionalFactorsSummary({
                ...baseInput,
                paidHolidays: {
                    value: -5,
                    impact: "positive",
                },
            })
        ).toThrow();
    });


    it("rejects invalid paid holiday values", () => {
        expect(() =>
            prepareAdvancedAdditionalFactorsSummary({
                ...baseInput,
                paidHolidays: {
                    value: NaN,
                    impact: "positive",
                },
            })
        ).toThrow();
    });


    it("rejects empty custom factor names", () => {
        expect(() =>
            prepareAdvancedAdditionalFactorsSummary({
                ...baseInput,
                customFactors: [
                    {
                        id: "custom-1",
                        name: "   ",
                        impact: "positive",
                    },
                ],
            })
        ).toThrow(
            "Custom additional factor name cannot be empty."
        );
    });

});


// ============================================
// COMPLETE ADVANCED EVALUATION
// ============================================


describe("calculateAdvancedEvaluationResult", () => {

    function createBaseInput(): AdvancedEvaluationInput {
        return {
            personalisation: {
                mainGoal: "balanced",
                currency: "EUR",
                minimumHourlyEarnings: 10,
                weights: {
                    financial: 33.3,
                    career: 33.3,
                    satisfaction: 33.4,
                },
            },

            financial: {
                period: "month",

                income: {
                    baseSalaryAfterTax: 2000,
                    bonuses: 0,
                    tipsAndCommissions: 0,
                    customIncome: [],
                },

                expenses: {
                    transport: 0,
                    meals: 0,
                    uniformAndEquipment: 0,
                    trainingAndCertifications: 0,
                    customExpenses: [],
                },

                time: {
                    paidWorkingHours: 100,
                    unpaidOvertime: 0,
                    commuting: 0,
                    homePreparation: 0,
                    trainingOutsideWork: 0,
                    customTime: [],
                },
            },

            career: {
                skillDevelopment: 5,
                networking: 5,
                academicCredits: "yes",
                curriculumRelevance: 5,
            },

            satisfaction: {
                colleagues: 5,
                management: 5,
                workLifeBalance: 5,
                stressManageability: 5,
            },

            additionalFactors: null,
        };
    }


    it("calculates a complete evaluation", () => {

        const result = calculateAdvancedEvaluationResult(
            createBaseInput()
        );

        expect(result.areaResults).toEqual({
            financial: {
                totalIncomeAfterTax: 2000,
                totalJobExpenses: 0,
                netEarningsAfterJobExpenses: 2000,
                totalCommittedHours: 100,
                effectiveHourlyEarnings: 20,
                financialScore: 100,
                financialRequirementMet: true,
            },

            career: {
                score: 100,
                scoredCriteria: 4,
            },

            satisfaction: {
                score: 100,
                scoredCriteria: 4,
            },
        });

        expect(result.overallScore).toBeCloseTo(100);
        expect(result.verdict).toBe("definitelyWorthIt");
    });


    it("applies the financial override for Money priority", () => {

        const input = createBaseInput();

        input.personalisation.mainGoal = "money";
        input.personalisation.weights = {
            financial: 60,
            career: 20,
            satisfaction: 20,
        };

        input.financial.income.baseSalaryAfterTax = 500;

        const result = calculateAdvancedEvaluationResult(input);

        expect(result.areaResults.financial.effectiveHourlyEarnings)
            .toBe(5);

        expect(result.areaResults.financial.financialRequirementMet)
            .toBe(false);

        expect(result.overallScore).toBe(55);
        expect(result.verdict).toBe("notWorthIt");
    });


    it("allows the Career growth exception to the financial override", () => {

        const input = createBaseInput();

        input.personalisation.mainGoal = "careerGrowth";
        input.personalisation.weights = {
            financial: 20,
            career: 60,
            satisfaction: 20,
        };

        input.financial.income.baseSalaryAfterTax = 500;

        const result = calculateAdvancedEvaluationResult(input);

        expect(result.areaResults.financial.financialRequirementMet)
            .toBe(false);

        expect(result.overallScore).toBe(85);
        expect(result.verdict).toBe("definitelyWorthIt");
    });


    it("returns no overall score when Career has fewer than two answered criteria", () => {

        const input = createBaseInput();

        input.career = {
            skillDevelopment: 5,
            networking: null,
            academicCredits: null,
            curriculumRelevance: null,
        };

        const result = calculateAdvancedEvaluationResult(input);

        expect(result.areaResults.career.score).toBeNull();
        expect(result.areaResults.career.scoredCriteria).toBe(1);

        expect(result.overallScore).toBeNull();
        expect(result.verdict).toBeNull();
    });


    it("returns no overall score when Satisfaction has fewer than two answered criteria", () => {

        const input = createBaseInput();

        input.satisfaction = {
            colleagues: 5,
            management: null,
            workLifeBalance: null,
            stressManageability: null,
        };

        const result = calculateAdvancedEvaluationResult(input);

        expect(result.areaResults.satisfaction.score).toBeNull();
        expect(result.areaResults.satisfaction.scoredCriteria).toBe(1);

        expect(result.overallScore).toBeNull();
        expect(result.verdict).toBeNull();
    });


    it("applies the financial override even when another core area is unavailable", () => {

        const input = createBaseInput();

        input.personalisation.mainGoal = "balanced";
        input.personalisation.weights = {
            financial: 33.3,
            career: 33.3,
            satisfaction: 33.4,
        };

        input.financial.income.baseSalaryAfterTax = 500;

        input.career = {
            skillDevelopment: null,
            networking: null,
            academicCredits: null,
            curriculumRelevance: null,
        };

        const result = calculateAdvancedEvaluationResult(input);

        expect(result.overallScore).toBeNull();

        expect(result.areaResults.financial.financialRequirementMet)
            .toBe(false);

        expect(result.verdict).toBe("notWorthIt");
    });


    it("keeps Additional factors independent from all scores", () => {

        const inputWithoutExtras = createBaseInput();

        const resultWithoutExtras =
            calculateAdvancedEvaluationResult(inputWithoutExtras);

        const inputWithExtras = createBaseInput();

        inputWithExtras.additionalFactors = {
            paidHolidays: {
                value: 30,
                impact: "positive",
            },

            parentalLeave: {
                value: "yes",
                impact: "positive",
            },

            pensionContribution: null,
            healthInsurance: null,
            mealsAccommodation: null,

            relocation: {
                value: "permanent",
                impact: "negative",
            },

            workingArrangement: {
                value: "hybrid",
                impact: "positive",
            },

            contractStability: {
                value: "permanent",
                impact: "positive",
            },

            customFactors: [
                {
                    id: "custom-1",
                    name: "Flexible working hours",
                    impact: "positive",
                },
            ],
        };

        const resultWithExtras =
            calculateAdvancedEvaluationResult(inputWithExtras);

        expect(resultWithExtras.areaResults)
            .toEqual(resultWithoutExtras.areaResults);

        expect(resultWithExtras.overallScore)
            .toBe(resultWithoutExtras.overallScore);

        expect(resultWithExtras.verdict)
            .toBe(resultWithoutExtras.verdict);

        expect(resultWithExtras.input.additionalFactors)
            .not.toBeNull();
    });


    it("preserves an independent input snapshot", () => {

        const input = createBaseInput();

        const result = calculateAdvancedEvaluationResult(input);

        input.financial.income.baseSalaryAfterTax = 500;

        input.personalisation.weights.financial = 60;

        expect(result.input.financial.income.baseSalaryAfterTax)
            .toBe(2000);

        expect(result.input.personalisation.weights.financial)
            .toBe(33.3);
    });


    it("creates an independent evaluation date", () => {

        const evaluatedAt = new Date("2026-12-09T10:00:00Z");

        const result = calculateAdvancedEvaluationResult(
            createBaseInput(),
            evaluatedAt
        );

        expect(result.evaluatedAt).toEqual(evaluatedAt);
        expect(result.evaluatedAt).not.toBe(evaluatedAt);
    });


    it("rejects an invalid evaluation date", () => {

        expect(() =>
            calculateAdvancedEvaluationResult(
                createBaseInput(),
                new Date("invalid")
            )
        ).toThrow("Invalid evaluation date.");
    });

});
