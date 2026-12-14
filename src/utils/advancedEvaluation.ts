
import type {
    AdvancedNumericAnswer,
    AdvancedCustomNumericAnswer,
    AdvancedIncomeInput,
    AdvancedExpensesInput,
    AdvancedTimeInput,
    AdvancedFinancialInput,
    AdvancedFinancialAreaResult,
    AdvancedCareerInput,
    AdvancedCareerAreaResult,
    AdvancedRatingAnswer,
    AdvancedYesNoAnswer,
    AdvancedSatisfactionInput,
    AdvancedSatisfactionAreaResult,
    AdvancedEvaluationGoal,
    AdvancedEvaluationArea,
    AdvancedEvaluationWeights,
    AdvancedEvaluationAreaResults,
    AdvancedEvaluationVerdict,
    AdvancedAdditionalFactorsInput,
    AdvancedAdditionalFactorsSummary,
    AdvancedAdditionalFactorAnswer,
    AdvancedPredefinedAdditionalFactorKey,
    AdvancedEvaluationInput,
    AdvancedEvaluationResult,
} from "@/types/advancedEvaluation";


// ============================================
// VALIDATION HELPERS
// ============================================

export function validateAdvancedNonNegativeNumber(
    value: number,
    fieldName: string
): void {
    if (!Number.isFinite(value) || value < 0) {
        throw new Error(
            `${fieldName} must be a valid non-negative number.`
        );
    }
}


function validateAdvancedPositiveNumber(
    value: number,
    fieldName: string
): void {
    validateAdvancedNonNegativeNumber(value, fieldName);

    if (value <= 0) {
        throw new Error(
            `${fieldName} must be greater than zero.`
        );
    }
}


// ============================================
// NUMERIC ANSWER RESOLUTION
// ============================================

// All optional financial values are numbers after validation.
// Empty optional form fields are converted to zero by the schema.

type AdvancedOptionalNumericAnswer =
    | AdvancedNumericAnswer
    | AdvancedCustomNumericAnswer;


export function resolveAdvancedNumericAnswer(
    value: AdvancedOptionalNumericAnswer,
    fieldName = "Value"
): number {

    validateAdvancedNonNegativeNumber(value, fieldName);

    return value;
}


// ============================================
// NUMERIC ANSWER SUMMATION
// ============================================

export function sumAdvancedNumericAnswers(
    values: readonly AdvancedOptionalNumericAnswer[],
    fieldName = "Value"
): number {

    return values.reduce((total, value) => {

        const resolvedValue = resolveAdvancedNumericAnswer(
            value,
            fieldName
        );

        return total + resolvedValue;

    }, 0);
}


// ============================================
// FINANCIAL — INCOME CALCULATION
// ============================================

export function calculateAdvancedIncome(
    input: AdvancedIncomeInput
): number {

    // Base salary is mandatory.
    validateAdvancedNonNegativeNumber(
        input.baseSalaryAfterTax,
        "Base salary"
    );

    // Calculate all additional income.
    // Empty optional values have already become zero.
    const additionalIncome = sumAdvancedNumericAnswers(
        [
            input.bonuses,
            input.tipsAndCommissions,
            ...input.customIncome.map((entry) => entry.amount),
        ],
        "Income"
    );

    const totalIncome =
        input.baseSalaryAfterTax + additionalIncome;

    validateAdvancedNonNegativeNumber(
        totalIncome,
        "Total income"
    );

    return totalIncome;
}


// ============================================
// FINANCIAL — EXPENSES CALCULATION
// ============================================

export function calculateAdvancedExpenses(
    input: AdvancedExpensesInput
): number {

    const totalExpenses = sumAdvancedNumericAnswers(
        [
            input.transport,
            input.meals,
            input.uniformAndEquipment,
            input.trainingAndCertifications,
            ...input.customExpenses.map((entry) => entry.amount),
        ],
        "Expenses"
    );

    validateAdvancedNonNegativeNumber(
        totalExpenses,
        "Total expenses"
    );

    return totalExpenses;
}


// ============================================
// FINANCIAL — TIME CALCULATION
// ============================================

export function calculateAdvancedCommittedHours(
    input: AdvancedTimeInput
): number {

    // Paid working hours are required.
    validateAdvancedNonNegativeNumber(
        input.paidWorkingHours,
        "Paid working hours"
    );

    // Calculate all additional committed time.
    const additionalHours = sumAdvancedNumericAnswers(
        [
            input.unpaidOvertime,
            input.commuting,
            input.homePreparation,
            input.trainingOutsideWork,
            ...input.customTime.map((entry) => entry.hours),
        ],
        "Time"
    );

    const totalCommittedHours =
        input.paidWorkingHours + additionalHours;

    // A valid evaluation must contain some committed working time.
    validateAdvancedPositiveNumber(
        totalCommittedHours,
        "Total committed hours"
    );

    return totalCommittedHours;
}


// ============================================
// FINANCIAL — COMPLETE AREA CALCULATION
// ============================================

export function calculateAdvancedFinancialAreaResult(
    input: AdvancedFinancialInput,
    minimumHourlyEarnings: number
): AdvancedFinancialAreaResult {

    // The minimum hourly target is mandatory.
    validateAdvancedPositiveNumber(
        minimumHourlyEarnings,
        "Minimum hourly earnings"
    );

    // Calculate the three financial groups independently.
    const totalIncomeAfterTax = calculateAdvancedIncome(
        input.income
    );

    const totalJobExpenses = calculateAdvancedExpenses(
        input.expenses
    );

    const totalCommittedHours = calculateAdvancedCommittedHours(
        input.time
    );

    // Calculate net earnings.
    const netEarningsAfterJobExpenses =
        totalIncomeAfterTax - totalJobExpenses;

    // Total committed hours are guaranteed to be greater than zero.
    const effectiveHourlyEarnings =
        netEarningsAfterJobExpenses / totalCommittedHours;

    // Check whether the financial requirement is met.
    const financialRequirementMet =
        effectiveHourlyEarnings >= minimumHourlyEarnings;

    // Calculate the financial score.
    // Target = 50 points; twice the target = 100 points.
    const financialScore = Math.min(
        100,
        Math.max(
            0,
            (effectiveHourlyEarnings / minimumHourlyEarnings) * 50
        )
    );

    return {
        totalIncomeAfterTax,
        totalJobExpenses,
        netEarningsAfterJobExpenses,
        totalCommittedHours,
        effectiveHourlyEarnings,
        financialScore,
        financialRequirementMet,
    };
}


// ============================================
// CAREER — SCORING HELPERS
// ============================================

function calculateAdvancedCriterionScore(
    answer: AdvancedRatingAnswer | AdvancedYesNoAnswer
): number | null {

    switch (answer) {

        case null:
            return null;

        case "yes":
            return 100;

        case "no":
            return 0;

        default:
            if (
                !Number.isInteger(answer) ||
                answer < 1 ||
                answer > 5
            ) {
                throw new Error("Invalid evaluation rating.");
            }

            return ((answer - 1) / 4) * 100;
    }
}


// ============================================
// CAREER — AREA CALCULATION
// ============================================

export function calculateAdvancedCareerAreaResult(
    input: AdvancedCareerInput
): AdvancedCareerAreaResult {

    const scores = [
        calculateAdvancedCriterionScore(input.skillDevelopment),
        calculateAdvancedCriterionScore(input.networking),
        calculateAdvancedCriterionScore(input.academicCredits),
        calculateAdvancedCriterionScore(input.curriculumRelevance),
    ].filter(
        (score): score is number => score !== null
    );

    // At least two applicable answers are required.
    if (scores.length < 2) {
        return {
            score: null,
            scoredCriteria: scores.length,
        };
    }

    const score =
        scores.reduce((total, current) => total + current, 0) /
        scores.length;

    return {
        score,
        scoredCriteria: scores.length,
    };
}


// ============================================
// SATISFACTION — AREA CALCULATION
// ============================================

export function calculateAdvancedSatisfactionAreaResult(
    input: AdvancedSatisfactionInput
): AdvancedSatisfactionAreaResult {

    const scores = [
        calculateAdvancedCriterionScore(input.colleagues),
        calculateAdvancedCriterionScore(input.management),
        calculateAdvancedCriterionScore(input.workLifeBalance),
        calculateAdvancedCriterionScore(input.stressManageability),
    ].filter(
        (score): score is number => score !== null
    );

    // At least two applicable answers are required.
    if (scores.length < 2) {
        return {
            score: null,
            scoredCriteria: scores.length,
        };
    }

    const score =
        scores.reduce((total, current) => total + current, 0) /
        scores.length;

    return {
        score,
        scoredCriteria: scores.length,
    };
}


// ============================================
// ADVANCED EVALUATION — WEIGHT PRESETS
// ============================================

const ADVANCED_GOAL_WEIGHT_PRESETS: Record<
    AdvancedEvaluationGoal,
    AdvancedEvaluationWeights
> = {
    money: {
        financial: 60,
        career: 20,
        satisfaction: 20,
    },

    careerGrowth: {
        financial: 20,
        career: 60,
        satisfaction: 20,
    },

    satisfaction: {
        financial: 20,
        career: 20,
        satisfaction: 60,
    },

    balanced: {
        financial: 1,
        career: 1,
        satisfaction: 1,
    },
};


// ============================================
// PRIORITY WEIGHT CALCULATION
// ============================================

export function calculateAdvancedEvaluationWeights(
    mainGoal: AdvancedEvaluationGoal
): AdvancedEvaluationWeights {

    const preset = ADVANCED_GOAL_WEIGHT_PRESETS[mainGoal];

    if (!preset) {
        throw new Error("Invalid evaluation goal.");
    }

    const areas: AdvancedEvaluationArea[] = [
        "financial",
        "career",
        "satisfaction",
    ];

    const totalOriginalWeight = areas.reduce(
        (total, area) => total + preset[area],
        0
    );

    const weights: AdvancedEvaluationWeights = {
        financial: 0,
        career: 0,
        satisfaction: 0,
    };

    let assignedWeight = 0;

    areas.forEach((area, index) => {

        const isLastArea = index === areas.length - 1;

        if (isLastArea) {
            // Ensure the weights always total exactly 100.
            weights[area] = Number(
                (100 - assignedWeight).toFixed(1)
            );

            return;
        }

        const normalisedWeight =
            (preset[area] / totalOriginalWeight) * 100;

        const roundedWeight = Number(
            normalisedWeight.toFixed(1)
        );

        weights[area] = roundedWeight;
        assignedWeight += roundedWeight;
    });

    return weights;
}


// ============================================
// OVERALL SCORE CALCULATION
// ============================================

export function calculateAdvancedOverallScore(
    areaResults: AdvancedEvaluationAreaResults,
    weights: AdvancedEvaluationWeights
): number | null {

    // Validate weights.
    const weightValues = [
        weights.financial,
        weights.career,
        weights.satisfaction,
    ];

    weightValues.forEach((weight) => {
        validateAdvancedNonNegativeNumber(weight, "Area weight");

        if (weight <= 0 || weight > 100) {
            throw new Error(
                "Every evaluation area must have a positive weight up to 100."
            );
        }
    });

    const totalWeight = weightValues.reduce(
        (total, weight) => total + weight,
        0
    );

    if (Math.abs(totalWeight - 100) > 0.01) {
        throw new Error("Evaluation weights must total 100%.");
    }

    const financialScore =
        areaResults.financial.financialScore;

    const careerScore =
        areaResults.career.score;

    const satisfactionScore =
        areaResults.satisfaction.score;

    // Every area needs a valid score.
    if (
        careerScore === null ||
        satisfactionScore === null
    ) {
        return null;
    }

    // Validate available scores.
    const scores = [
        financialScore,
        careerScore,
        satisfactionScore,
    ];

    scores.forEach((score) => {
        validateAdvancedNonNegativeNumber(score, "Area score");

        if (score > 100) {
            throw new Error("Area scores cannot exceed 100.");
        }
    });

    const overallScore =
        (financialScore * weights.financial +
         careerScore * weights.career +
         satisfactionScore * weights.satisfaction) / 100;

    return Math.min(100, Math.max(0, overallScore));
}


// ============================================
// ADVANCED EVALUATION — VERDICT THRESHOLDS
// ============================================

export const ADVANCED_EVALUATION_VERDICT_THRESHOLDS = {
    notWorthIt: 20,
    probablyNotWorthIt: 40,
    mixed: 60,
    worthIt: 80,
} as const;


// ============================================
// ADVANCED EVALUATION — FINAL VERDICT
// ============================================

export function calculateAdvancedEvaluationVerdict(
    overallScore: number | null,
    financialRequirementMet: boolean,
    mainGoal: AdvancedEvaluationGoal
): AdvancedEvaluationVerdict | null {

    // Validate the overall score when available.
    if (overallScore !== null) {
        validateAdvancedNonNegativeNumber(
            overallScore,
            "Overall score"
        );

        if (overallScore > 100) {
            throw new Error(
                "Overall score cannot exceed 100."
            );
        }
    }

    // Financial threshold override.
    // Career growth is the only exception.
    if (
        !financialRequirementMet &&
        mainGoal !== "careerGrowth"
    ) {
        return "notWorthIt";
    }

    // Without an overall score, we cannot determine
    // the numerical verdict.
    if (overallScore === null) {
        return null;
    }

    const thresholds =
        ADVANCED_EVALUATION_VERDICT_THRESHOLDS;

    if (overallScore < thresholds.notWorthIt) {
        return "notWorthIt";
    }

    if (overallScore < thresholds.probablyNotWorthIt) {
        return "probablyNotWorthIt";
    }

    if (overallScore < thresholds.mixed) {
        return "mixed";
    }

    if (overallScore < thresholds.worthIt) {
        return "worthIt";
    }

    return "definitelyWorthIt";
}


// ============================================
// ADDITIONAL FACTORS — SUMMARY PREPARATION
// ============================================


export function prepareAdvancedAdditionalFactorsSummary(
    input: AdvancedAdditionalFactorsInput
): AdvancedAdditionalFactorsSummary | null {

    const summary: AdvancedAdditionalFactorsSummary = {
        positive: [],
        negative: [],
    };

    // Add a summary item to its impact group.
    function addItem(
        item: AdvancedAdditionalFactorsSummary["positive"][number]
    ) {
        if (item.impact === "positive") {
            summary.positive.push(item);
        } else {
            summary.negative.push(item);
        }
    }

    // Add a Yes/No factor.
    // Yes = Positive, No = Negative.
    function addYesNoFactor(
        key: AdvancedPredefinedAdditionalFactorKey,
        value: "yes" | "no" | null,
        amount?: number | null
    ) {
        if (value === null) return;

        if (amount !== null && amount !== undefined) {
            validateAdvancedNonNegativeNumber(amount, key);
        }

        addItem({
            id: key,
            key,
            value,
            impact: value === "yes" ? "positive" : "negative",
            ...(amount !== null && amount !== undefined && {
                amount,
            }),
        });
    }

    // ----------------------------------------
    // PAID HOLIDAYS
    // ----------------------------------------

    if (input.paidHolidays !== null) {
        const answer = input.paidHolidays;

        addYesNoFactor(
            "paidHolidays",
            answer.hasPaidHolidays,
            answer.hasPaidHolidays === "yes"
                ? answer.daysPerMonth
                : null
        );
    }

    // ----------------------------------------
    // PENSION CONTRIBUTION
    // ----------------------------------------

    if (input.pensionContribution !== null) {
        const answer = input.pensionContribution;

        if (
            answer.percentage !== null &&
            answer.percentage > 100
        ) {
            throw new Error(
                "Pension contribution cannot exceed 100%."
            );
        }

        addYesNoFactor(
            "pensionContribution",
            answer.hasPensionContribution,
            answer.hasPensionContribution === "yes"
                ? answer.percentage
                : null
        );
    }

    // ----------------------------------------
    // OTHER YES / NO FACTORS
    // ----------------------------------------

    addYesNoFactor("healthInsurance", input.healthInsurance);
    addYesNoFactor("meals", input.meals);
    addYesNoFactor("accommodation", input.accommodation);

    // ----------------------------------------
    // RELOCATION ASSISTANCE
    // ----------------------------------------

    if (input.relocationAssistance !== null) {
        const value = input.relocationAssistance;

        addItem({
            id: "relocationAssistance",
            key: "relocationAssistance",
            value,
            impact: value === "none" ? "negative" : "positive",
        });
    }

    // ----------------------------------------
    // CONTRACT STABILITY
    // ----------------------------------------

    if (input.contractStability !== null) {
        const answer = input.contractStability;

        addItem({
            id: "contractStability",
            key: "contractStability",
            value: answer.value,
            impact: answer.impact,
        });
    }

    // ----------------------------------------
    // CUSTOM FACTORS
    // ----------------------------------------

    for (const factor of input.customFactors) {
        if (!factor.name.trim()) {
            throw new Error(
                "Custom additional factor name cannot be empty."
            );
        }

        addItem({
            id: factor.id,
            key: "custom",
            value: factor.name,
            impact: factor.impact,
            ...(factor.description !== undefined && {
                description: factor.description,
            }),
        });
    }

    // ----------------------------------------
    // EMPTY SUMMARY
    // ----------------------------------------

    if (
        summary.positive.length === 0 &&
        summary.negative.length === 0
    ) {
        return null;
    }

    return summary;
}


// ============================================
// INPUT SNAPSHOT
// ============================================

function cloneAdvancedFactorAnswer<T extends string | number>(
    answer: AdvancedAdditionalFactorAnswer<T>
): AdvancedAdditionalFactorAnswer<T> {

    if (answer === null) {
        return null;
    }

    return { ...answer };
}



function createAdvancedEvaluationInputSnapshot(
    input: AdvancedEvaluationInput
): AdvancedEvaluationInput {

    const additionalFactors = input.additionalFactors;

    return {
        personalisation: {
            ...input.personalisation,
            weights: {
                ...input.personalisation.weights,
            },
        },

        financial: {
            period: input.financial.period,

            income: {
                ...input.financial.income,
                customIncome:
                    input.financial.income.customIncome.map(
                        (entry) => ({ ...entry })
                    ),
            },

            expenses: {
                ...input.financial.expenses,
                customExpenses:
                    input.financial.expenses.customExpenses.map(
                        (entry) => ({ ...entry })
                    ),
            },

            time: {
                ...input.financial.time,
                customTime:
                    input.financial.time.customTime.map(
                        (entry) => ({ ...entry })
                    ),
            },
        },

        career: {
            ...input.career,
        },

        satisfaction: {
            ...input.satisfaction,
        },

        additionalFactors: {
            paidHolidays: additionalFactors.paidHolidays
                ? { ...additionalFactors.paidHolidays }
                : null,

            pensionContribution: additionalFactors.pensionContribution
                ? { ...additionalFactors.pensionContribution }
                : null,

            healthInsurance: additionalFactors.healthInsurance,

            meals: additionalFactors.meals,

            accommodation: additionalFactors.accommodation,

            relocationAssistance: additionalFactors.relocationAssistance,

            contractStability: cloneAdvancedFactorAnswer(
                additionalFactors.contractStability
            ),

            customFactors:
                additionalFactors.customFactors.map(
                    (factor) => ({ ...factor })
                ),
        },
    };
}



// ============================================
// COMPLETE ADVANCED EVALUATION CALCULATION
// ============================================

export function calculateAdvancedEvaluationResult(
    input: AdvancedEvaluationInput,
    evaluatedAt: Date = new Date()
): AdvancedEvaluationResult {

    // Validate evaluation date.
    if (
        !(evaluatedAt instanceof Date) ||
        !Number.isFinite(evaluatedAt.getTime())
    ) {
        throw new Error("Invalid evaluation date.");
    }

    // 1. Calculate Financial.
    const financial = calculateAdvancedFinancialAreaResult(
        input.financial,
        input.personalisation.minimumHourlyEarnings
    );

    // 2. Calculate Career.
    const career = calculateAdvancedCareerAreaResult(
        input.career
    );

    // 3. Calculate Satisfaction.
    const satisfaction = calculateAdvancedSatisfactionAreaResult(
        input.satisfaction
    );

    // Combine the three area results.
    const areaResults = {
        financial,
        career,
        satisfaction,
    };

    // 4. Calculate overall score.
    const overallScore = calculateAdvancedOverallScore(
        areaResults,
        input.personalisation.weights
    );

    // 5. Calculate final verdict.
    const verdict = calculateAdvancedEvaluationVerdict(
        overallScore,
        financial.financialRequirementMet,
        input.personalisation.mainGoal
    );

    // 6. Preserve an independent input snapshot.
    const inputSnapshot =
        createAdvancedEvaluationInputSnapshot(input);

    return {
        input: inputSnapshot,
        areaResults,
        overallScore,
        verdict,
        evaluatedAt: new Date(evaluatedAt.getTime()),
    };
}









