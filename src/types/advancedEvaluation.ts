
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


// FORM-ONLY ANSWER STATES

// Temporary form states used by the existing UI.
// These will be removed when the form components are updated.
export type AdvancedAnswerState =
    | "notApplicable"
    | "unknown";

export type AdvancedRatingAnswer =
    | AdvancedRating
    | null;

export type AdvancedRatingFormAnswer =
    | AdvancedRating
    | "excluded"
    | null;

export type AdvancedNumericAnswer = number;

export type AdvancedCustomNumericAnswer = number;

export type AdvancedYesNoAnswer =
    | "yes"
    | "no"
    | null;

// Form-only state for the academic credits question.
export type AdvancedYesNoFormAnswer =
    | "yes"
    | "no"
    | "excluded"
    | null;

// ADDITIONAL FACTOR IMPACT

export type AdvancedFactorImpact =
    | "positive"
    | "negative"

export type AdvancedFactorFormImpact =
    | AdvancedFactorImpact
    | null;


// ============================================
// FORM ANSWER TYPES
// ============================================

// Financial values while the user is typing.
// Empty strings are allowed in the form.
// Validation will convert optional empty values to zero.

export type AdvancedFormNumericAnswer = string;

// ============================================
// PERSONALISATION FORM VALUES
// ============================================

export type AdvancedPersonalisationFormValues = {
    mainGoal: AdvancedEvaluationGoal;

    currency: CurrencyCode;

    // Required. Must be greater than zero after validation.
    minimumHourlyEarnings: string;
};


// ============================================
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

    // Required minimum acceptable net earnings per hour.
    // Always a positive number after validation.
    minimumHourlyEarnings: number;

    // Calculated from mainGoal.
    // The three weights must total 100.
    weights: AdvancedEvaluationWeights;
};


// ============================================
// CUSTOM FINANCIAL ENTRIES
// ============================================

// Custom financial entries use numeric values after validation.
// Entries can be removed instead of marked as N/A.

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

    // Optional form values become zero after validation.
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
    // Null means excluded or unanswered.
    academicCredits: AdvancedYesNoAnswer;

    curriculumRelevance: AdvancedRatingAnswer;
};


// ============================================
// SATISFACTION INPUT
// ============================================

export type AdvancedSatisfactionRatingAnswer =
    AdvancedRatingAnswer;

export type AdvancedSatisfactionInput = {
    colleagues: AdvancedSatisfactionRatingAnswer;

    management: AdvancedSatisfactionRatingAnswer;

    workLifeBalance: AdvancedSatisfactionRatingAnswer;

    stressManageability: AdvancedSatisfactionRatingAnswer;
};



 // ============================================
// ADDITIONAL FACTOR ANSWERS
// ============================================

// Validated answer: a value and an explicitly selected impact.
export type AdvancedAdditionalFactorAnswer<T> = {
    value: T;
    impact: AdvancedFactorImpact;
} | null;


// Form answer: also supports an explicit exclusion.
// Impact can remain null until the user selects Positive or Negative.
export type AdvancedAdditionalFactorFormAnswer<T> =
    | {
        value: T;
        impact: AdvancedFactorFormImpact;
    }
    | "excluded"
    | null;


// ============================================
// ADDITIONAL FACTOR OPTIONS
// ============================================

export type AdvancedAdditionalYesNoValue =
    | "yes"
    | "no";


export type AdvancedRelocationAssistance =
    | "none"
    | "temporary"
    | "permanent";


export type AdvancedContractStability =
    | "permanent"
    | "fixedTerm"
    | "temporarySeasonal"
    | "selfEmployed";

// Paid holidays: days accrued per month.
export type AdvancedPaidHolidaysInput = {
    hasPaidHolidays: AdvancedAdditionalYesNoValue;
    daysPerMonth: number | null;
};


// Employer pension contribution.
export type AdvancedPensionContributionInput = {
    hasPensionContribution: AdvancedAdditionalYesNoValue;
    percentage: number | null;
};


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

    // Yes/No automatically determines the impact.
    paidHolidays: AdvancedPaidHolidaysInput | null;

    // Yes/No automatically determines the impact.
    pensionContribution: AdvancedPensionContributionInput | null;

    // Yes = Positive, No = Negative.
    healthInsurance: AdvancedAdditionalYesNoValue | null;

    // Yes = Positive, No = Negative.
    meals: AdvancedAdditionalYesNoValue | null;

    // Yes = Positive, No = Negative.
    accommodation: AdvancedAdditionalYesNoValue | null;

    // None = Negative; Temporary/Permanent = Positive.
    relocationAssistance: AdvancedRelocationAssistance | null;

    // Requires an explicit Positive/Negative impact.
    contractStability: AdvancedAdditionalFactorAnswer<
        AdvancedContractStability
    >;

    customFactors: AdvancedCustomFactor[];
};


// ============================================
// ADDITIONAL FACTORS — SUMMARY TYPES
// ============================================

export type AdvancedPredefinedAdditionalFactorKey =
    | "paidHolidays"
    | "pensionContribution"
    | "healthInsurance"
    | "meals"
    | "accommodation"
    | "relocationAssistance"
    | "contractStability";


export type AdvancedAdditionalFactorSummaryItem = {
    id: string;

    // Identifies the predefined field or custom entry.
    key: AdvancedPredefinedAdditionalFactorKey | "custom";

    // Original selected value, or custom factor name.
    value: string | number;

    impact: AdvancedFactorImpact;

    // Optional numeric detail:
    // - Paid holidays: days per month.
    // - Pension contribution: employer percentage.
    amount?: number;

    // Used only by custom factors.
    description?: string;
};


export type AdvancedAdditionalFactorsSummary = {
    positive: AdvancedAdditionalFactorSummaryItem[];
    negative: AdvancedAdditionalFactorSummaryItem[];
};



// ============================================
// COMPLETE ADVANCED EVALUATION INPUT
// ============================================

export type AdvancedEvaluationInput = {
    // User preferences selected before starting.
    personalisation: AdvancedEvaluationPreferences;

    // Three mandatory evaluation sections.
    financial: AdvancedFinancialInput;
    career: AdvancedCareerInput;
    satisfaction: AdvancedSatisfactionInput;

    additionalFactors: AdvancedAdditionalFactorsInput;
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

// These form types temporarily retain the old answer states
// until the rating controls are updated.

export type AdvancedCareerFormValues = {
    skillDevelopment: AdvancedRatingFormAnswer;

    networking: AdvancedRatingFormAnswer;

    academicCredits: AdvancedYesNoFormAnswer;

    curriculumRelevance: AdvancedRatingFormAnswer;
};

export type AdvancedSatisfactionFormValues = {
    colleagues: AdvancedRatingFormAnswer;

    management: AdvancedRatingFormAnswer;

    workLifeBalance: AdvancedRatingFormAnswer;

    stressManageability: AdvancedRatingFormAnswer;
};



 // ============================================
// ADDITIONAL FACTORS FORM VALUES
// ============================================

export type AdvancedPaidHolidaysFormAnswer = {
    hasPaidHolidays: AdvancedAdditionalYesNoValue | null;
    daysPerMonth: string;
};


export type AdvancedPensionContributionFormAnswer = {
    hasPensionContribution: AdvancedAdditionalYesNoValue | null;
    percentage: string;
};


export type AdvancedCustomFactorFormValue = {
    id: string;
    name: string;
    impact: AdvancedFactorImpact;
    description: string;
};


export type AdvancedAdditionalFactorsFormValues = {

    paidHolidays: AdvancedPaidHolidaysFormAnswer;

    pensionContribution: AdvancedPensionContributionFormAnswer;

    healthInsurance: AdvancedAdditionalYesNoValue | null;

    meals: AdvancedAdditionalYesNoValue | null;

    accommodation: AdvancedAdditionalYesNoValue | null;

    relocationAssistance: AdvancedRelocationAssistance | null;

    contractStability: AdvancedAdditionalFactorFormAnswer<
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

    additionalFactors: AdvancedAdditionalFactorsFormValues;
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
    totalIncomeAfterTax: number;

    // Total job-related expenses, including custom expenses.
    totalJobExpenses: number;

    // Income after tax minus job-related expenses.
    netEarningsAfterJobExpenses: number;

    // Total committed hours, including custom time.
    // Must be greater than zero for a valid evaluation.
    totalCommittedHours: number;

    // Net earnings divided by total committed hours.
    effectiveHourlyEarnings: number;

    // Score from 0 to 100.
    financialScore: number;

    // Whether the minimum hourly earnings target was reached.
    financialRequirementMet: boolean;
};


// ============================================
// CAREER AND SATISFACTION RESULTS
// ============================================

export type AdvancedScoredAreaResult = {
    // Normalised score from 0 to 100.
    // Null when fewer than two criteria are scored.
    score: number | null;

    // Number of criteria included in the calculation.
    // At least two are required for a valid section score.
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
    // Null when Career or Satisfaction has insufficient answers.
    overallScore: number | null;

    // Final verdict.
    // Null when an overall score cannot be calculated,
    // unless the financial threshold override applies.
    verdict: AdvancedEvaluationVerdict | null;

    // Date and time of the completed evaluation.
    evaluatedAt: Date;
};


