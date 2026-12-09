import type { CurrencyCode } from "@/data/currencies";
// ============================================
// BASIC TYPES
// ============================================

// USER PRIORITY

export type AdvancedEvaluationGoal =
    | "money"
    | "careerGrowth"
    | "satisfaction"
    | "balanced";


// FINANCIAL FREQUENCY

export type AdvancedEvaluationPeriod =
    | "week"
    | "month"
    | "year";


// RATINGS

export type AdvancedRating = 1 | 2 | 3 | 4 | 5;


// ANSWER STATES

export type AdvancedAnswerState =
    | "notApplicable"
    | "unknown";

// Rating: 1–5, N/A, Unknown or unanswered.
export type AdvancedRatingAnswer =
    | AdvancedRating
    | AdvancedAnswerState
    | null;

// Numeric value: zero or greater, N/A, Unknown or unanswered.
export type AdvancedNumericAnswer =
    | number
    | AdvancedAnswerState
    | null;

// Yes / No answers, including N/A, Unknown and unanswered.
export type AdvancedYesNoAnswer =
    | "yes"
    | "no"
    | AdvancedAnswerState
    | null;


// ADDITIONAL FACTORS

export type AdvancedFactorImpact =
    | "positive"
    | "negative"
    | "neutral";


// ============================================
// FORM ANSWER TYPES
// ============================================

// Numeric fields while the user is typing.
// Empty string means unanswered.
export type AdvancedFormNumericAnswer =
    | string
    | AdvancedAnswerState;


// ============================================
// PERSONALISATION FORM VALUES
// ============================================

export type AdvancedPersonalisationFormValues = {
    mainGoal: AdvancedEvaluationGoal;

    currency: CurrencyCode;

    // Empty string means no financial target.
    minimumHourlyEarnings: string;
};



/// ============================================
// PERSONALISATION PREFERENCES
// ============================================

// THE THREE CORE EVALUATION AREAS

export type AdvancedEvaluationArea =
    | "financial"
    | "career"
    | "satisfaction";


// AREA WEIGHTS

export type AdvancedEvaluationWeights =
    Record<AdvancedEvaluationArea, number>;


// COMPLETE PERSONALISATION PREFERENCES

export type AdvancedEvaluationPreferences = {
    mainGoal: AdvancedEvaluationGoal;

    // ISO 4217 currency code.
    currency: CurrencyCode;

    // Minimum acceptable effective net earnings per hour.
    // Null means the user hasn't provided a target.
    minimumHourlyEarnings: number | null;

    // Calculated from mainGoal.
    // The three weights must total 100.
    weights: AdvancedEvaluationWeights;
};


// ============================================
// CUSTOM FINANCIAL ENTRIES
// ============================================

// Custom income and expense entries use currency values.
// N/A is not necessary because entries can be removed.

export type AdvancedCustomNumericAnswer = Exclude<
    AdvancedNumericAnswer,
    "notApplicable"
>;


export type AdvancedCustomIncomeEntry = {
    id: string;
    name: string;
    amount: AdvancedCustomNumericAnswer;
};


export type AdvancedCustomExpenseEntry = {
    id: string;
    name: string;
    amount: AdvancedCustomNumericAnswer;
};


export type AdvancedCustomTimeEntry = {
    id: string;
    name: string;
    hours: AdvancedCustomNumericAnswer;
};

// ============================================
// FINANCIAL — INCOME
// ============================================

export type AdvancedIncomeInput = {
    // Required. Zero is allowed.
    baseSalaryAfterTax: number;

    bonuses: AdvancedNumericAnswer;

    tipsAndCommissions: AdvancedNumericAnswer;

    customIncome: AdvancedCustomIncomeEntry[];
};

// ============================================
// FINANCIAL — EXPENSES
// ============================================

export type AdvancedExpensesInput = {
    transport: AdvancedNumericAnswer;

    meals: AdvancedNumericAnswer;

    uniformAndEquipment: AdvancedNumericAnswer;

    trainingAndCertifications: AdvancedNumericAnswer;

    customExpenses: AdvancedCustomExpenseEntry[];
};

// ============================================
// FINANCIAL — TIME
// ============================================

export type AdvancedTimeInput = {
    // Required. Zero is allowed.
    // Includes regular hours and paid overtime.
    paidWorkingHours: number;

    unpaidOvertime: AdvancedNumericAnswer;

    commuting: AdvancedNumericAnswer;

    homePreparation: AdvancedNumericAnswer;

    trainingOutsideWork: AdvancedNumericAnswer;

    customTime: AdvancedCustomTimeEntry[];
};

// ============================================
// COMPLETE FINANCIAL INPUT
// ============================================

export type AdvancedFinancialInput = {
    period: AdvancedEvaluationPeriod;

    income: AdvancedIncomeInput;

    expenses: AdvancedExpensesInput;

    time: AdvancedTimeInput;
};



// ============================================
// CAREER INPUT
// ============================================

export type AdvancedCareerInput = {
    skillDevelopment: AdvancedRatingAnswer;

    networking: AdvancedRatingAnswer;

    // Yes = 100, No = 0.
    // N/A and Unknown are excluded from scoring.
    academicCredits: AdvancedYesNoAnswer;

    curriculumRelevance: AdvancedRatingAnswer;
};


// ============================================
// SATISFACTION INPUT
// ============================================

// Rating or Unknown, but not N/A.
export type AdvancedSatisfactionRatingAnswer = Exclude<
    AdvancedRatingAnswer,
    "notApplicable"
>;


export type AdvancedSatisfactionInput = {
    // N/A is allowed.
    colleagues: AdvancedRatingAnswer;

    // N/A is allowed.
    management: AdvancedRatingAnswer;

    // Only rating, Unknown or unanswered.
    workLifeBalance: AdvancedSatisfactionRatingAnswer;

    // Only rating, Unknown or unanswered.
    stressManageability: AdvancedSatisfactionRatingAnswer;
};


 // ============================================
// ADDITIONAL FACTOR ANSWERS
// ============================================

export type AdvancedAdditionalFactorAnswer<T> =
    | {
        value: T;
        impact: AdvancedFactorImpact;
    }
    | {
        value: "unknown";
    }
    | null;



// ============================================
// ADDITIONAL FACTOR OPTIONS
// ============================================

// Parental leave, pension and health insurance.

export type AdvancedAdditionalYesNoValue =
    | "yes"
    | "no";


// Free meals / accommodation.

export type AdvancedMealsAccommodation =
    | "meals"
    | "accommodation"
    | "both"
    | "neither";


// Relocation.

export type AdvancedRelocation =
    | "no"
    | "temporary"
    | "permanent";


// Working arrangement.

export type AdvancedWorkingArrangement =
    | "onSite"
    | "hybrid"
    | "remote";


// Contract stability.

export type AdvancedContractStability =
    | "permanent"
    | "fixedTerm"
    | "temporarySeasonal"
    | "selfEmployed";


// ============================================
// CUSTOM ADDITIONAL FACTORS
// ============================================

export type AdvancedCustomFactor = {
    id: string;

    name: string;

    impact: AdvancedFactorImpact;

    description?: string;
};



// ============================================
// ADDITIONAL FACTORS INPUT
// ============================================

export type AdvancedAdditionalFactorsInput = {

    // Number of paid holiday days per year.
    paidHolidays: AdvancedAdditionalFactorAnswer<number>;

    parentalLeave: AdvancedAdditionalFactorAnswer<
        AdvancedAdditionalYesNoValue
    >;

    pensionContribution: AdvancedAdditionalFactorAnswer<
        AdvancedAdditionalYesNoValue
    >;

    healthInsurance: AdvancedAdditionalFactorAnswer<
        AdvancedAdditionalYesNoValue
    >;

    mealsAccommodation: AdvancedAdditionalFactorAnswer<
        AdvancedMealsAccommodation
    >;

    relocation: AdvancedAdditionalFactorAnswer<
        AdvancedRelocation
    >;

    workingArrangement: AdvancedAdditionalFactorAnswer<
        AdvancedWorkingArrangement
    >;

    contractStability: AdvancedAdditionalFactorAnswer<
        AdvancedContractStability
    >;

    // User-created factors.
    customFactors: AdvancedCustomFactor[];
};


// ============================================
// ADDITIONAL FACTORS — SUMMARY TYPES
// ============================================

export type AdvancedPredefinedAdditionalFactorKey =
    | "paidHolidays"
    | "parentalLeave"
    | "pensionContribution"
    | "healthInsurance"
    | "mealsAccommodation"
    | "relocation"
    | "workingArrangement"
    | "contractStability";


export type AdvancedAdditionalFactorSummaryItem = {
    id: string;

    // Identifies the predefined field or custom entry.
    key: AdvancedPredefinedAdditionalFactorKey | "custom";

    // Original selected value, or custom factor name.
    value: string | number;

    impact: AdvancedFactorImpact;

    // Used only by custom factors.
    description?: string;
};


export type AdvancedUnknownAdditionalFactor = {
    key: AdvancedPredefinedAdditionalFactorKey;
};


export type AdvancedAdditionalFactorsSummary = {
    positive: AdvancedAdditionalFactorSummaryItem[];

    negative: AdvancedAdditionalFactorSummaryItem[];

    neutral: AdvancedAdditionalFactorSummaryItem[];

    unknown: AdvancedUnknownAdditionalFactor[];
};



/// ============================================
// COMPLETE ADVANCED EVALUATION INPUT
// ============================================

export type AdvancedEvaluationInput = {
    // User preferences selected before starting.
    personalisation: AdvancedEvaluationPreferences;

    // Three mandatory evaluation sections.
    financial: AdvancedFinancialInput;
    career: AdvancedCareerInput;
    satisfaction: AdvancedSatisfactionInput;

    // Entire section can be skipped.
    // Null means the user skipped it.
    additionalFactors: AdvancedAdditionalFactorsInput | null;
};


// ============================================
// FINANCIAL FORM VALUES
// ============================================

export type AdvancedFinancialFormValues = {
    period: AdvancedEvaluationPeriod;

    income: {
        baseSalaryAfterTax: string;

        bonuses: AdvancedFormNumericAnswer;

        tipsAndCommissions: AdvancedFormNumericAnswer;

        customIncome: AdvancedCustomIncomeFormEntry[];
    };

    expenses: {
        transport: AdvancedFormNumericAnswer;

        meals: AdvancedFormNumericAnswer;

        uniformAndEquipment: AdvancedFormNumericAnswer;

        trainingAndCertifications: AdvancedFormNumericAnswer;

        customExpenses: AdvancedCustomExpenseFormEntry[];
    };

    time: {
        paidWorkingHours: string;

        unpaidOvertime: AdvancedFormNumericAnswer;

        commuting: AdvancedFormNumericAnswer;

        homePreparation: AdvancedFormNumericAnswer;

        trainingOutsideWork: AdvancedFormNumericAnswer;

        customTime: AdvancedCustomTimeFormEntry[];
    };
};


// ============================================
// CUSTOM FINANCIAL FORM ENTRIES
// ============================================

export type AdvancedCustomIncomeFormEntry = {
    id: string;
    name: string;
    amount: string;
};

export type AdvancedCustomExpenseFormEntry = {
    id: string;
    name: string;
    amount: string;
};

export type AdvancedCustomTimeFormEntry = {
    id: string;
    name: string;
    hours: string;
};


// ============================================
// CAREER AND SATISFACTION FORM VALUES
// ============================================

export type AdvancedCareerFormValues = AdvancedCareerInput;

export type AdvancedSatisfactionFormValues =
    AdvancedSatisfactionInput;


// ============================================
// ADDITIONAL FACTORS FORM VALUES
// ============================================

export type AdvancedPaidHolidaysFormAnswer =
    | {
        value: string;
        impact: AdvancedFactorImpact;
    }
    | {
        value: "unknown";
    }
    | null;


export type AdvancedCustomFactorFormValue = {
    id: string;
    name: string;
    impact: AdvancedFactorImpact;
    description: string;
};


export type AdvancedAdditionalFactorsFormValues = {
    paidHolidays: AdvancedPaidHolidaysFormAnswer;

    parentalLeave: AdvancedAdditionalFactorAnswer<
        AdvancedAdditionalYesNoValue
    >;

    pensionContribution: AdvancedAdditionalFactorAnswer<
        AdvancedAdditionalYesNoValue
    >;

    healthInsurance: AdvancedAdditionalFactorAnswer<
        AdvancedAdditionalYesNoValue
    >;

    mealsAccommodation: AdvancedAdditionalFactorAnswer<
        AdvancedMealsAccommodation
    >;

    relocation: AdvancedAdditionalFactorAnswer<
        AdvancedRelocation
    >;

    workingArrangement: AdvancedAdditionalFactorAnswer<
        AdvancedWorkingArrangement
    >;

    contractStability: AdvancedAdditionalFactorAnswer<
        AdvancedContractStability
    >;

    customFactors: AdvancedCustomFactorFormValue[];
};


// ============================================
// COMPLETE ADVANCED EVALUATION FORM VALUES
// ============================================

export type AdvancedEvaluationFormValues = {
    personalisation: AdvancedPersonalisationFormValues;

    financial: AdvancedFinancialFormValues;

    career: AdvancedCareerFormValues;

    satisfaction: AdvancedSatisfactionFormValues;

    additionalFactors: AdvancedAdditionalFactorsFormValues | null;
};


// ============================================
// VALIDATED FORM OUTPUT
// ============================================

export type AdvancedEvaluationFormOutput = Omit<
    AdvancedEvaluationInput,
    "personalisation"
> & {
    personalisation: Omit<
        AdvancedEvaluationPreferences,
        "weights"
    >;
};



// ============================================
// FINANCIAL AREA RESULT
// ============================================

export type AdvancedFinancialAreaResult = {
    // Total income after tax, including custom income.
    // Null when any required financial input is unknown or unanswered.
    totalIncomeAfterTax: number | null;

    // Total job-related expenses, including custom expenses.
    // Null when any expense input is unknown or unanswered.
    totalJobExpenses: number | null;

    // Income after tax minus job-related expenses.
    netEarningsAfterJobExpenses: number | null;

    // Total committed hours, including custom time.
    // Null when any time input is unknown or unanswered.
    totalCommittedHours: number | null;

    // Net earnings divided by total committed hours.
    effectiveHourlyEarnings: number | null;

    // Score from 0 to 100.
    // Null when the target or financial calculation is unavailable.
    financialScore: number | null;

    // Whether the minimum hourly earnings target was reached.
    // Null when the target or financial calculation is unavailable.
    financialRequirementMet: boolean | null;
};


// ============================================
// CAREER AND SATISFACTION RESULTS
// ============================================

export type AdvancedScoredAreaResult = {
    // Normalised score from 0 to 100.
    // Null when no applicable answers are available.
    score: number | null;

    // Number of criteria included in the calculation.
    // N/A, Unknown and unanswered criteria are excluded.
    scoredCriteria: number;
};


// Individual area results.

export type AdvancedCareerAreaResult =
    AdvancedScoredAreaResult;


export type AdvancedSatisfactionAreaResult =
    AdvancedScoredAreaResult;



// ============================================
// COMBINED AREA RESULTS
// ============================================

export type AdvancedEvaluationAreaResults = {
    financial: AdvancedFinancialAreaResult;

    career: AdvancedCareerAreaResult;

    satisfaction: AdvancedSatisfactionAreaResult;
};



// ============================================
// OVERALL VERDICT
// ============================================

export type AdvancedEvaluationVerdict =
    | "notWorthIt"
    | "probablyNotWorthIt"
    | "mixed"
    | "worthIt"
    | "definitelyWorthIt";



// ============================================
// COMPLETE ADVANCED EVALUATION RESULT
// ============================================

export type AdvancedEvaluationResult = {
    // Snapshot of the original validated input,
    // including personalisation preferences.
    input: AdvancedEvaluationInput;

    // Calculated results for the three core areas.
    areaResults: AdvancedEvaluationAreaResults;

    // Final weighted score from 0 to 100.
    // Null when a positively weighted area has no valid score.
    overallScore: number | null;

    // Final verdict.
    // Null when an overall score cannot be calculated.
    verdict: AdvancedEvaluationVerdict | null;

    // Date and time of the completed evaluation.
    evaluatedAt: Date;
};


