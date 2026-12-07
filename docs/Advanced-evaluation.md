# Worth It — Advanced Evaluation Implementation Roadmap

**Project:** Worth It (Expo / React Native)  
**Feature:** Advanced Job Evaluation  
**Status:** Planning completed — ready for implementation

---

## 1. Final specification

The Advanced Evaluation will have four sections:

### 1. Financial (required)

**Frequency:** Weekly / Monthly / Yearly. One global setting applies to all recurring financial and time inputs.

All income must be entered after tax. Expenses must include applicable taxes.

**Income**
- [ ] Base salary after tax
- [ ] Bonuses
- [ ] Tips / commissions
- [ ] Additional income
- [ ] Custom income entries

**Expenses**
- [ ] Transport / commuting
- [ ] Meals at work
- [ ] Uniform / equipment
- [ ] Training / certifications
- [ ] Other expenses
- [ ] Custom expense entries

**Time**
- [ ] Paid working hours (normal working hours + paid overtime)
- [ ] Unpaid overtime
- [ ] Commuting
- [ ] Work at home / preparation
- [ ] Training outside working hours
- [ ] Other additional time
- [ ] Custom time entries

### 2. Career

- [ ] Learning new skills
- [ ] Networking opportunities
- [ ] Academic credits
- [ ] Curriculum relevance

### 3. Satisfaction

- [ ] Friendly colleagues
- [ ] Friendly management
- [ ] Work-life balance
- [ ] Manageability of work stress

### 4. Additional factors (optional)

This entire section can be skipped.

None of its fields affect the Financial, Career, Satisfaction or Overall scores, or the effective hourly earnings.

- [ ] Paid holidays (days per year)
- [ ] Parental leave
- [ ] Employer pension contribution
- [ ] Health insurance
- [ ] Free meals / accommodation
- [ ] Relocation
- [ ] Smartworking
- [ ] Job security / contract stability
- [ ] Custom positive / negative / neutral factors

### General rules

- [ ] Distinguish zero, Not applicable and Unknown / unanswered.
- [ ] Custom entries for income, expenses and time.
- [ ] Custom entries for additional factors.
- [ ] Reuse suitable UI components from Quick Evaluation.
- [ ] Keep Advanced Evaluation's data model and calculation separate.
- [ ] Four-step mobile flow followed by Review and Results.

---

# PHASE 1 — Preparation and architecture

## Step 1. Inspect the existing Quick Evaluation

- [ ] Review the existing Quick Evaluation folder structure.
- [ ] Identify reusable components.
- [ ] Review existing rating components.
- [ ] Review financial inputs and currency handling.
- [ ] Review existing validation patterns.
- [ ] Review navigation and screen layout.
- [ ] Review how user priorities and preferences are currently handled.
- [ ] Identify existing utilities that can safely be reused.

**Goal:** Understand what we already have before creating anything new.

**Important:** Do not unnecessarily modify working Quick Evaluation functionality.

## Step 2. Define the Advanced Evaluation field specification

Create a detailed reference for every input.

For each field, establish:

- [ ] Field name and purpose.
- [ ] Input type (number, rating, selection, text, etc.).
- [ ] Required or optional.
- [ ] Whether Not applicable is supported.
- [ ] How Unknown / unanswered is represented.
- [ ] Validation rules.
- [ ] Whether it contributes to a score or financial calculation.

Also define:

- [ ] Global frequency setting.
- [ ] Frequency behaviour for custom entries.
- [ ] Behaviour of optional and skipped sections.
- [ ] Treatment of zero values.
- [ ] Handling of incomplete evaluations.

**Goal:** Have a complete field specification before writing the TypeScript models.

## Step 3. Create the Advanced Evaluation type definitions

Create separate TypeScript types for Advanced Evaluation.

Suggested structure (file names can be adjusted to match the existing project):

- [ ] `advancedEvaluation.ts` — main evaluation types.
- [ ] `advancedEvaluationFinancial.ts` — financial data types.
- [ ] `advancedEvaluationCareer.ts` — career data types.
- [ ] `advancedEvaluationSatisfaction.ts` — satisfaction data types.
- [ ] `advancedEvaluationExtras.ts` — additional factors.
- [ ] `advancedEvaluationResult.ts` — calculated results.

Define the main data structures:

- [ ] AdvancedEvaluationInput.
- [ ] FinancialInput.
- [ ] IncomeInput.
- [ ] ExpenseInput.
- [ ] TimeInput.
- [ ] CareerInput.
- [ ] SatisfactionInput.
- [ ] AdditionalFactorsInput.
- [ ] AdvancedEvaluationResult.

Decide how custom entries will be represented using reusable types.

**Goal:** Have a complete, type-safe data model independent of Quick Evaluation.

---

# PHASE 2 — Calculation logic

## Step 4. Implement frequency conversion utilities

Create reusable functions to normalize weekly, monthly and yearly values.

- [ ] Weekly to yearly conversion.
- [ ] Monthly to yearly conversion.
- [ ] Yearly values remain unchanged.
- [ ] Apply the same conversion rules to income.
- [ ] Apply the same conversion rules to expenses.
- [ ] Apply the same conversion rules to time.

Use a consistent annual calculation basis internally.

Paid holidays are an exception: store them as days per year and use them only in Additional factors.

**Goal:** Every recurring financial and time value must be comparable regardless of the selected frequency.

## Step 5. Implement Financial calculations

Create separate financial calculation functions.

- [ ] Calculate total annual income.
- [ ] Calculate total annual expenses.
- [ ] Calculate net earnings after job expenses.
- [ ] Calculate total annual paid working hours.
- [ ] Include unpaid overtime.
- [ ] Include commuting time.
- [ ] Include preparation and home-working time.
- [ ] Include additional training time.
- [ ] Include custom time entries.
- [ ] Calculate total committed hours.
- [ ] Calculate effective net hourly earnings.
- [ ] Handle missing and invalid values safely.

Formula:

`Net earnings = Total net income - Total job expenses`

`Effective hourly earnings = Net earnings / Total committed hours`

Prevent double counting between regular working hours, paid overtime and additional time.

**Goal:** The Financial calculation must work independently of the UI.

## Step 6. Implement Career scoring

- [ ] Define how each rating contributes to the Career score.
- [ ] Define how academic credits contribute.
- [ ] Decide how Yes / No / Not applicable / Unknown are handled.
- [ ] Exclude unanswered and non-applicable fields from the calculation.
- [ ] Define behaviour when too few fields have been answered.
- [ ] Return a normalized score.

**Goal:** Produce a consistent Career score without treating missing information as a negative result.

## Step 7. Implement Satisfaction scoring

- [ ] Reuse the existing 1–5 rating scale.
- [ ] Define the conversion to a normalized score.
- [ ] Handle Unknown / unanswered.
- [ ] Handle Not applicable where appropriate.
- [ ] Calculate the Satisfaction score.
- [ ] Define behaviour when insufficient answers are available.

**Goal:** Produce a consistent Satisfaction score.

## Step 8. Implement Overall scoring

- [ ] Define how Financial, Career and Satisfaction contribute to the overall score.
- [ ] Reuse the existing user priority/weighting preferences where appropriate.
- [ ] Define fallback weights when preferences are unavailable.
- [ ] Handle missing section scores.
- [ ] Define the overall verdict thresholds.
- [ ] Check that the calculation cannot produce misleading results from incomplete evaluations.

**Goal:** Calculate an overall result consistently with the existing Worth It philosophy.

## Step 9. Implement Additional factors logic

- [ ] Define the predefined additional factor types.
- [ ] Define Positive / Negative / Neutral classification.
- [ ] Define custom additional factors.
- [ ] Support optional descriptions.
- [ ] Support an entirely skipped section.
- [ ] Prepare the data for display in Results.

**Important:** Additional factors must never affect any numerical score or hourly earnings.

**Goal:** Store and present contextual information separately from the scoring system.

## Step 10. Add calculation tests

Use the project's existing testing framework.

**Financial tests**
- [ ] Weekly conversion.
- [ ] Monthly conversion.
- [ ] Yearly conversion.
- [ ] Income calculations.
- [ ] Expense calculations.
- [ ] Total committed hours.
- [ ] Effective hourly earnings.
- [ ] Zero and missing values.
- [ ] Custom entries.
- [ ] No double counting.

**Career and Satisfaction tests**
- [ ] Individual ratings.
- [ ] Normalized scores.
- [ ] Missing answers.
- [ ] Not applicable answers.
- [ ] Insufficient answers.

**Overall and Additional factors tests**
- [ ] Priority weighting.
- [ ] Missing section scores.
- [ ] Verdict thresholds.
- [ ] Skipped Additional factors.
- [ ] Confirm Additional factors never affect scores or hourly earnings.

**Goal:** All calculation logic should be tested before connecting it to the UI.

---

# PHASE 3 — UI implementation

## Step 11. Create the Advanced Evaluation flow

- [ ] Create the dedicated Advanced Evaluation route.
- [ ] Create the main flow component.
- [ ] Implement four-step navigation.
- [ ] Implement progress indication.
- [ ] Implement Back and Continue navigation.
- [ ] Preserve entered data when navigating between steps.
- [ ] Implement the optional Additional factors step.
- [ ] Implement Review and Results navigation.

**Goal:** Establish the flow before filling it with all the individual fields.

## Step 12. Build the Financial screen

Divide the screen into three groups:

**Income**
- [ ] Base salary.
- [ ] Bonuses.
- [ ] Tips / commissions.
- [ ] Additional income.
- [ ] Custom income.

**Expenses**
- [ ] Transport.
- [ ] Meals.
- [ ] Uniform / equipment.
- [ ] Training / certifications.
- [ ] Other expenses.
- [ ] Custom expenses.

**Time**
- [ ] Paid working hours.
- [ ] Unpaid overtime.
- [ ] Commuting.
- [ ] Work at home / preparation.
- [ ] Training outside working hours.
- [ ] Other additional time.
- [ ] Custom time.

Additional tasks:

- [ ] Add global frequency selector.
- [ ] Synchronize all relevant input labels and units.
- [ ] Reuse existing currency and number input components.
- [ ] Display calculated totals where helpful.
- [ ] Add validation and helpful error messages.
- [ ] Keep optional inputs collapsed or unobtrusive.

**Goal:** Complete the Financial step with a simple and understandable mobile interface.

## Step 13. Build the Career screen

- [ ] Implement Learning new skills.
- [ ] Implement Networking opportunities.
- [ ] Implement Academic credits.
- [ ] Implement Curriculum relevance.
- [ ] Reuse the existing rating component.
- [ ] Add Not applicable / Unknown where appropriate.
- [ ] Add concise descriptions.
- [ ] Validate the inputs.

**Goal:** Complete Career without unnecessary text or complicated interactions.

## Step 14. Build the Satisfaction screen

- [ ] Implement Friendly colleagues.
- [ ] Implement Friendly management.
- [ ] Implement Work-life balance.
- [ ] Implement Manageability of work stress.
- [ ] Reuse the existing rating component.
- [ ] Add Unknown / unanswered states.
- [ ] Validate the inputs.

**Goal:** Maintain a consistent experience with Quick Evaluation.

## Step 15. Build the Additional factors screen

- [ ] Implement Paid holidays.
- [ ] Implement Parental leave.
- [ ] Implement Employer pension contribution.
- [ ] Implement Health insurance.
- [ ] Implement Free meals / accommodation.
- [ ] Implement Relocation.
- [ ] Implement Smartworking.
- [ ] Implement Job security / contract stability.
- [ ] Implement custom factors.
- [ ] Implement Positive / Negative / Neutral classification.
- [ ] Allow the entire section to be skipped.

**Goal:** Make this section flexible without making it mandatory or affecting scores.

---

# PHASE 4 — Review and Results

## Step 16. Build the Review screen

- [ ] Display a summary of all four sections.
- [ ] Display Financial totals.
- [ ] Display the selected frequency.
- [ ] Display Career and Satisfaction answers.
- [ ] Display Additional factors when provided.
- [ ] Indicate skipped or incomplete fields.
- [ ] Allow users to return to any section and edit their answers.
- [ ] Ensure the review reflects the latest input values.

**Goal:** Give users the opportunity to check their information before calculating the result.

## Step 17. Build the Results screen

- [ ] Display the overall score.
- [ ] Display the overall verdict.
- [ ] Display Financial score.
- [ ] Display Career score.
- [ ] Display Satisfaction score.
- [ ] Display effective net hourly earnings.
- [ ] Display the financial breakdown.
- [ ] Display Additional factors separately.
- [ ] Show which information was unavailable or not applicable.
- [ ] Make the results easy to understand on mobile.

Reuse suitable visual components from Quick Evaluation without reusing its calculation logic.

**Goal:** Provide a more detailed result while maintaining the simple Worth It design philosophy.

---

# PHASE 5 — Integration and final testing

## Step 18. Integrate with the rest of the app

- [ ] Connect Advanced Evaluation to the existing navigation.
- [ ] Ensure the entry point is consistent with Quick Evaluation.
- [ ] Check compatibility with existing user preferences.
- [ ] Prepare the result structure for future saving and history functionality.
- [ ] Avoid making authentication or saving a requirement for completing an evaluation unless already supported by the existing app architecture.

**Goal:** Make Advanced Evaluation work as a natural part of Worth It.

## Step 19. Localization and UI polish

- [ ] Add all English translations.
- [ ] Keep translation keys organized by section.
- [ ] Check compatibility with the other supported languages.
- [ ] Check light mode.
- [ ] Check dark mode.
- [ ] Check spacing and separators.
- [ ] Check keyboard behaviour and input focus.
- [ ] Check number and currency formatting.
- [ ] Check screen sizes and scrolling.
- [ ] Remove unnecessary descriptions and visual clutter.

**Goal:** Make the feature feel consistent with the rest of the application.

## Step 20. Final testing

- [ ] Complete a full evaluation with all fields filled.
- [ ] Complete an evaluation with optional fields skipped.
- [ ] Complete an evaluation with Not applicable answers.
- [ ] Complete an evaluation with Unknown answers.
- [ ] Test zero income / zero expenses scenarios where valid.
- [ ] Test custom income, expenses and time.
- [ ] Test different frequencies.
- [ ] Check that totals are correct.
- [ ] Check that Additional factors never change scores.
- [ ] Check navigation and data persistence while moving between steps.
- [ ] Check validation and error handling.
- [ ] Test on Android.
- [ ] Test on Web.
- [ ] Check that Quick Evaluation still works correctly.
- [ ] Run the complete test suite.

**Goal:** Consider Advanced Evaluation complete only when the full flow and calculations work reliably.

---

# Completion criteria

Advanced Evaluation v1 is considered complete when:

- [ ] All four sections are implemented.
- [ ] All financial calculations are correct.
- [ ] Career and Satisfaction scoring works correctly.
- [ ] Overall scoring works with the user's priorities.
- [ ] Missing, zero and N/A values are handled correctly.
- [ ] Additional factors remain independent from all scores and hourly earnings.
- [ ] Custom entries work correctly.
- [ ] Review and Results work correctly.
- [ ] UI is consistent with the rest of Worth It.
- [ ] Android and Web have been tested.
- [ ] All tests pass.
- [ ] Existing Quick Evaluation functionality remains unaffected.

---

## Development principles

1. **One step at a time.** Complete and test each milestone before moving to the next.
2. **Plan before coding.** Agree on data structures and calculations before implementing their UI.
3. **Reuse when appropriate.** Prefer existing shared components rather than creating duplicate implementations.
4. **Keep the code understandable.** Avoid unnecessary dependencies and overengineering.
5. **Protect existing functionality.** Advanced Evaluation must not break Quick Evaluation.
6. **Keep the mobile experience simple.** Advanced does not mean complicated.
7. **Update this roadmap.** Check completed tasks and add new decisions or tasks when necessary.

**Current milestone: Step 1 — Inspect the existing Quick Evaluation.**