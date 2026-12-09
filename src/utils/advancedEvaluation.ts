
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
    AdvancedRating,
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


// ============================================
// NUMERIC ANSWER RESOLUTION
// ============================================

type AdvancedOptionalNumericAnswer =
    | AdvancedNumericAnswer
    | AdvancedCustomNumericAnswer;



export function resolveAdvancedNumericAnswer(
    value: AdvancedOptionalNumericAnswer,
    fieldName = "Value"
): number | null {

    switch (value) {
        case "notApplicable":
            return 0;

        case "unknown":
        case null:
            return null;

        default:
            validateAdvancedNonNegativeNumber(value, fieldName);
            return value;
    }
}



// ============================================
// NUMERIC ANSWER SUMMATION
// ============================================

export function sumAdvancedNumericAnswers(
    values: readonly AdvancedOptionalNumericAnswer[],
    fieldName = "Value"
): number | null {

    let total = 0;
    let hasIncompleteValue = false;

    for (const value of values) {
        const resolvedValue = resolveAdvancedNumericAnswer(
            value,
            fieldName
        );

        if (resolvedValue === null) {
            hasIncompleteValue = true;
            continue;
        }

        total += resolvedValue;
    }

    return hasIncompleteValue ? null : total;
}


 // ============================================
// FINANCIAL — INCOME CALCULATION
// ============================================

export function calculateAdvancedIncome(
    input: AdvancedIncomeInput
): number | null {

    // Base salary is mandatory.
    validateAdvancedNonNegativeNumber(
        input.baseSalaryAfterTax,
        "Base salary"
    );

    // Calculate all additional income.
    const additionalIncome = sumAdvancedNumericAnswers(
        [
            input.bonuses,
            input.tipsAndCommissions,
            ...input.customIncome.map((entry) => entry.amount),
        ],
        "Income"
    );

    // Unknown or unanswered income makes the total unavailable.
    if (additionalIncome === null) {
        return null;
    }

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
): number | null {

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

    // Unknown or unanswered expenses make the total unavailable.
    if (totalExpenses === null) {
        return null;
    }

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
): number | null {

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

    // Unknown or unanswered time makes the total unavailable.
    if (additionalHours === null) {
        return null;
    }

    const totalCommittedHours =
        input.paidWorkingHours + additionalHours;

    validateAdvancedNonNegativeNumber(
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
    minimumHourlyEarnings: number | null
): AdvancedFinancialAreaResult {

    // Validate the minimum hourly target.
    if (
        minimumHourlyEarnings !== null &&
        (
            !Number.isFinite(minimumHourlyEarnings) ||
            minimumHourlyEarnings <= 0
        )
    ) {
        throw new Error(
            "Minimum hourly earnings must be greater than zero."
        );
    }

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

    // Calculate net earnings only when income and expenses
    // are both available.
    const netEarningsAfterJobExpenses =
        totalIncomeAfterTax !== null &&
        totalJobExpenses !== null
            ? totalIncomeAfterTax - totalJobExpenses
            : null;

    // Calculate effective hourly earnings only when:
    // - Net earnings are available.
    // - Committed hours are available.
    // - Total committed hours are greater than zero.
    const effectiveHourlyEarnings =
        netEarningsAfterJobExpenses !== null &&
        totalCommittedHours !== null &&
        totalCommittedHours > 0
            ? netEarningsAfterJobExpenses / totalCommittedHours
            : null;

    // Check whether the financial requirement is met.
    const financialRequirementMet =
        minimumHourlyEarnings !== null &&
        effectiveHourlyEarnings !== null
            ? effectiveHourlyEarnings >= minimumHourlyEarnings
            : null;

    // Calculate the financial score.
    // Reuse the Quick Evaluation scoring formula.
    const financialScore =
        minimumHourlyEarnings === null ||
        effectiveHourlyEarnings === null
            ? null
            : Math.min(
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
        case "notApplicable":
        case "unknown":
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

    // No applicable answers means no Career score.
    if (scores.length === 0) {
        return {
            score: null,
            scoredCriteria: 0,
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

    // No applicable answers means no Satisfaction score.
    if (scores.length === 0) {
        return {
            score: null,
            scoredCriteria: 0,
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

    // Collect the three area scores.
    const scores = [
        areaResults.financial.financialScore,
        areaResults.career.score,
        areaResults.satisfaction.score,
    ];

    // Every positively weighted area needs a valid score.
    if (scores.some((score) => score === null)) {
        return null;
    }

    // Validate available scores.
    scores.forEach((score) => {
        validateAdvancedNonNegativeNumber(score!, "Area score");

        if (score! > 100) {
            throw new Error("Area scores cannot exceed 100.");
        }
    });

    const overallScore =
        (areaResults.financial.financialScore! * weights.financial +
         areaResults.career.score! * weights.career +
         areaResults.satisfaction.score! * weights.satisfaction) / 100;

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
    financialRequirementMet: boolean | null,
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
        financialRequirementMet === false &&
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
    input: AdvancedAdditionalFactorsInput | null
): AdvancedAdditionalFactorsSummary | null {

    // The entire section was skipped.
    if (input === null) {
        return null;
    }

    const summary: AdvancedAdditionalFactorsSummary = {
        positive: [],
        negative: [],
        neutral: [],
        unknown: [],
    };


    // Add a predefined factor to the correct group.
    function addFactor<T extends string | number>(
        key: AdvancedPredefinedAdditionalFactorKey,
        answer: AdvancedAdditionalFactorAnswer<T>
    ): void {

        // Unanswered fields are omitted.
        if (answer === null) {
            return;
        }

        // Unknown answers have no impact classification.
        if (!("impact" in answer)) {
            summary.unknown.push({ key });
            return;
        }

        // Validate numeric factor values, such as paid holidays.
        if (typeof answer.value === "number") {
            validateAdvancedNonNegativeNumber(
                answer.value,
                key
            );
        }

        const item = {
            id: key,
            key,
            value: answer.value,
            impact: answer.impact,
        };

        summary[answer.impact].push(item);
    }


    // Process predefined factors.
    addFactor("paidHolidays", input.paidHolidays);

    addFactor("parentalLeave", input.parentalLeave);

    addFactor("pensionContribution", input.pensionContribution);

    addFactor("healthInsurance", input.healthInsurance);

    addFactor("mealsAccommodation", input.mealsAccommodation);

    addFactor("relocation", input.relocation);

    addFactor("workingArrangement", input.workingArrangement);

    addFactor("contractStability", input.contractStability);


    // Process custom factors.
    for (const factor of input.customFactors) {

        if (!factor.name.trim()) {
            throw new Error(
                "Custom additional factor name cannot be empty."
            );
        }

        const item = {
            id: factor.id,
            key: "custom" as const,
            value: factor.name,
            impact: factor.impact,
            ...(factor.description !== undefined && {
                description: factor.description,
            }),
        };

        summary[factor.impact].push(item);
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

        additionalFactors: additionalFactors === null
            ? null
            : {
                paidHolidays: cloneAdvancedFactorAnswer(
                    additionalFactors.paidHolidays
                ),

                parentalLeave: cloneAdvancedFactorAnswer(
                    additionalFactors.parentalLeave
                ),

                pensionContribution: cloneAdvancedFactorAnswer(
                    additionalFactors.pensionContribution
                ),

                healthInsurance: cloneAdvancedFactorAnswer(
                    additionalFactors.healthInsurance
                ),

                mealsAccommodation: cloneAdvancedFactorAnswer(
                    additionalFactors.mealsAccommodation
                ),

                relocation: cloneAdvancedFactorAnswer(
                    additionalFactors.relocation
                ),

                workingArrangement: cloneAdvancedFactorAnswer(
                    additionalFactors.workingArrangement
                ),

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








