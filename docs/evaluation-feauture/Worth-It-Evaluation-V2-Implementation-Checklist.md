# Worth It – Evaluation V2 Implementation Checklist

Use this document to track implementation progress. Check an item only after the feature has been implemented and verified in the app.

- `[ ]` = Not completed
- `[x]` = Implemented and verified

This checklist tracks deliverables, not development order. Follow **Worth-It-Evaluation-V2-Implementation-Schedule.md** for the recommended implementation sequence and dependencies.

---

## 1. Foundation and architecture

- [ ] **Existing codebase audit** — Review the current Advanced Evaluation, shared UI, providers, navigation, Firebase setup and tests before changing anything.
- [ ] **Reusable logic identified** — Confirm which existing calculation functions, types and UI components can be reused.
- [ ] **Evaluation V2 data models** — Define typed models for personalisation, financial data, Career, Satisfaction, Additional Factors and results.
- [ ] **Versioned calculations** — Store schema and calculation version information with saved evaluations.
- [ ] **Calculation layer separated from UI** — Keep financial calculations, section scores, weighting and verdict logic independent of screen components.
- [ ] **Evaluation state management** — Support editing and navigating between sections without losing entered information.
- [ ] **Local draft persistence** — Preserve an active evaluation locally, including for users without an account.

## 2. Personalisation

- [ ] **Priority selection** — Let users choose Money, Career Growth, Satisfaction or Balanced.
- [ ] **Currency selection** — Let users select the currency used throughout the evaluation.
- [ ] **Financial benchmark selection** — Let users choose one primary benchmark for the Financial score.
- [ ] **Minimum accepted wage benchmark** — Allow a user-defined minimum net hourly wage.
- [ ] **Expenses benchmark** — Use the user's personal expense total, or allow a manual total when no saved expenses exist.
- [ ] **National average benchmark** — Use an available national net hourly average with country, year, methodology and source information.
- [ ] **Savings goal benchmark structure** — Prepare the data and calculation interfaces for a selected savings goal; activate when Goals and Expenses are available.
- [ ] **Benchmark defaults and availability** — Use reliable defaults where available, and provide a clear alternative when benchmark data is unavailable.

## 3. Evaluation overview and navigation

- [ ] **Evaluation Overview screen** — Present Financial, Career, Satisfaction and Additional Factors as four interactive section cards.
- [ ] **Priority-based required indicators** — Mark Financial as always required and mark the priority-related sections as required.
- [ ] **Balanced priority requirements** — Require both Career and Satisfaction when Balanced is selected.
- [ ] **Section completion indicators** — Show which sections are not started, in progress, complete or still required.
- [ ] **Flexible section navigation** — Let users open and revisit sections without being forced through a rigid sequence.
- [ ] **Results availability rules** — Allow results when all required sections are complete; optional sections must not block results.

## 4. Financial section

- [ ] **Net income entry** — Capture total take-home income; gross income and tax calculations are out of scope.
- [ ] **Financial period selector** — Provide weekly, monthly and yearly periods inside the Financial section only.
- [ ] **Total time committed** — Capture total time for the same selected period, including relevant commuting and unpaid work-related time.
- [ ] **Period conversion helpers** — Make it easy to enter or convert time values without requiring users to calculate them manually.
- [ ] **Job-related expenses** — Allow optional expenses caused by the job, with each expense's amount and frequency.
- [ ] **Custom financial entries** — Allow users to add custom income or job-related expense items.
- [ ] **Expense defaults** — Treat missing job-related expenses as zero; do not invent personal expenses.
- [ ] **Live financial preview** — Show effective net hourly earnings and the selected benchmark comparison as values change.
- [ ] **Financial validation** — Require valid income and total time values before the Financial section can be completed.

## 5. Career section

- [ ] **Predefined Career criteria** — Include skill development, networking and curriculum relevance.
- [ ] **Career rating controls** — Use interactive five-point ratings rather than classic form inputs.
- [ ] **Academic and professional learning options** — Represent academic credits, recognised qualifications and training with suitable selectable options, not star ratings.
- [ ] **Career minimum-answer rule** — Require at least two answered criteria when Career is mandatory.
- [ ] **Career optionality** — Allow the section to be skipped when it is not required by the selected priority.

## 6. Satisfaction section

- [ ] **Predefined Satisfaction criteria** — Include colleagues, management, work-life balance and stress.
- [ ] **Satisfaction rating controls** — Use clear interactive five-point ratings with concise descriptions.
- [ ] **Stress scoring direction** — Ensure higher stress produces a less favourable contribution to Satisfaction.
- [ ] **Satisfaction minimum-answer rule** — Require at least two answered criteria when Satisfaction is mandatory.
- [ ] **Satisfaction optionality** — Allow the section to be skipped when it is not required by the selected priority.

## 7. Additional Factors

- [ ] **Predefined benefits and drawbacks** — Include relevant employment benefits and conditions.
- [ ] **Default factor direction** — Apply predefined positive or negative treatment where appropriate.
- [ ] **User-controlled factor direction** — Let users choose positive or negative for factors whose impact depends on personal circumstances.
- [ ] **Custom Additional Factors** — Allow users to add a named positive or negative factor.
- [ ] **Separate bonus/malus presentation** — Keep Additional Factors outside the main numerical score and display them separately in Results.

## 8. Scoring and verdict

- [ ] **Financial score calculation** — Compare effective net hourly earnings with the one selected financial benchmark.
- [ ] **Career score calculation** — Calculate the score from the answered predefined Career criteria.
- [ ] **Satisfaction score calculation** — Calculate the score from the answered predefined Satisfaction criteria.
- [ ] **Priority weighting** — Apply the selected priority to the Financial, Career and Satisfaction weights.
- [ ] **Available-section weighting** — Exclude missing optional sections and renormalise the weights of the sections that are included.
- [ ] **Required-section validation** — Do not calculate a final result until all sections required by the selected priority are complete.
- [ ] **Five-level verdicts** — Use Very poor, Poor, Fair, Good and Excellent with the agreed score ranges.
- [ ] **Verdict visual states** — Give the overall result card a score-dependent colour treatment and matching icon, including dark-mode support.
- [ ] **Calculation validation** — Verify boundary values, weighting behaviour, missing sections and benchmark changes with tests.

## 9. Results screen

- [ ] **Main result card** — Show only the score, verdict and selected priority in the main score area.
- [ ] **Financial recap** — Show the Financial score and effective net hourly earnings.
- [ ] **Career recap** — Show the Career score, or Not evaluated when skipped.
- [ ] **Satisfaction recap** — Show the Satisfaction score, or Not evaluated when skipped.
- [ ] **Additional Factors recap** — Display positive and negative factors separately.
- [ ] **Edit evaluation action** — Make it quick to return to the relevant section and change answers.
- [ ] **Detailed Review access** — Provide an optional, secondary view of the answers and calculation details.
- [ ] **Homepage action** — Allow users to leave the result and return to the homepage.

## 10. Benchmark comparison and recalculation

- [ ] **Change benchmark from Results** — Make the active Financial benchmark easy to change after the evaluation.
- [ ] **Benchmark preview** — Preview the new Financial and overall scores before applying a change.
- [ ] **Apply benchmark change** — Apply the selected benchmark and recalculate the active result only after user confirmation.
- [ ] **Preserve benchmark snapshot** — Keep the benchmark country, year, source, original value, currency and conversion details used for the result.
- [ ] **Country currency conversion** — Convert national benchmark values into the user's selected currency using the corresponding annual average exchange rate.
- [ ] **National benchmark disclosure** — Briefly explain that the reference is indicative and does not account for occupation, region, individual circumstances or cost of living.
- [ ] **Unavailable benchmark handling** — Never invent missing country data; explain when a benchmark cannot be provided.

## 11. Sharing

- [ ] **Quick share card** — Create a visually clear shareable result with score, verdict, priority and section summaries.
- [ ] **Optional job title in sharing** — Include a job title only when available and selected by the user.
- [ ] **Share privacy controls** — Do not automatically share personal wage thresholds, expenses, goals, notes or other private inputs.
- [ ] **Share earnings option** — Let users choose whether to include effective hourly earnings.
- [ ] **Share output validation** — Check the generated share content and image/layout on supported platforms.

## 12. Saving and Firebase

- [ ] **Registered-user save action** — Make cloud saving available only to authenticated users and only after they explicitly choose Save.
- [ ] **Save Evaluation screen** — Show optional metadata fields only when an authenticated user chooses to save.
- [ ] **Optional job title / role** — Allow users to name the job opportunity.
- [ ] **Optional employer and location** — Allow company and job location details to be added.
- [ ] **Optional employment type** — Allow permanent, fixed-term, temporary/seasonal, self-employed or other relevant types.
- [ ] **Optional personal notes** — Allow private notes to be stored with the saved evaluation.
- [ ] **Firebase evaluation document** — Save source inputs, result snapshot, benchmark snapshot and version information.
- [ ] **Ownership and access rules** — Ensure users can access only their own saved evaluations.
- [ ] **Authentication handoff** — Preserve the completed evaluation when an unregistered user signs in to save it.
- [ ] **Save confirmation and error handling** — Clearly communicate successful saves and recoverable failures.

## 13. Final validation and release readiness

- [ ] **End-to-end evaluation flow** — Verify the complete journey from Homepage through Personalisation, Evaluation and Results.
- [ ] **Priority-flow validation** — Test Money, Career Growth, Satisfaction and Balanced separately.
- [ ] **Registered-user validation** — Test saving, editing and sharing as an authenticated user.
- [ ] **Unregistered-user validation** — Test completing, editing and sharing without an account, and confirm no Firebase save occurs.
- [ ] **Draft recovery validation** — Confirm local progress survives navigation and the authentication handoff.
- [ ] **Responsive mobile UI review** — Check layouts, controls, keyboard behaviour, safe areas and scrolling on target devices.
- [ ] **Light and dark theme review** — Check cards, verdict colours, controls, text contrast and icons in both themes.
- [ ] **Accessibility review** — Check readable labels, touch targets, contrast and non-colour indicators.
- [ ] **Translation review** — Check all supported app languages and avoid literal translations of verdict labels.
- [ ] **TypeScript and test validation** — Run the project's type checks and relevant tests; resolve regressions.
- [ ] **Final manual regression** — Verify existing app features and shared components still work after the evaluation refactor.

---

# Future features – after Evaluation V2

These items are intentionally not required to complete the initial Evaluation V2 release. Keep them visible for future planning.

## A. Personal Expenses integration

- [ ] **Expenses module integration** — Use the user's saved recurring personal expenses as the Expenses benchmark source.
- [ ] **Manual expense total fallback** — Allow a user without configured expenses to enter a total during Personalisation.
- [ ] **Expense snapshot for evaluation** — Preserve the expense total and relevant currency/period used when the evaluation was created.

## B. Savings Goals integration

- [ ] **Goals module integration** — Allow a user to select an existing savings goal for an evaluation.
- [ ] **Goal target details** — Support target amount, amount already saved, target date and currency.
- [ ] **Required savings calculation** — Calculate the monthly or periodic savings needed to reach the selected goal.
- [ ] **Goal benchmark calculation** — Combine the selected goal's required savings with personal expenses to calculate required net hourly earnings.
- [ ] **Goal benchmark snapshot** — Preserve the goal values used in the original evaluation.

## C. Financial objective analysis

- [ ] **Can this job cover my expenses?** — Compare the job's effective earnings with the user's personal expense requirement.
- [ ] **Can this job help me reach my goal?** — Estimate whether the job can support the selected savings target within its timeframe.
- [ ] **Required hourly wage insight** — Show the net hourly earnings needed to meet the user's expenses and/or savings objective.
- [ ] **Goal completion projection** — Estimate how long the selected goal would take at the job's available savings rate.
- [ ] **Projection assumptions and caveats** — Explain that projections assume stable earnings and expenses and depend on the amount actually available to save.

## D. Further benchmark improvements

- [ ] **Expand country coverage** — Add more countries as reliable, comparable net earnings data becomes available.
- [ ] **Update benchmark datasets** — Add new reference years while preserving historical benchmark snapshots.
- [ ] **Median earnings benchmark research** — Evaluate whether a comparable national median net hourly benchmark can be added.
- [ ] **Benchmark data update process** — Document sources, methodology, currency conversion and dataset validation.

## E. Future evaluation improvements

- [ ] **Multiple goal comparison** — Explore evaluating how one job supports several savings goals without making the initial experience complicated.
- [ ] **Historical benchmark comparison** — Allow users to compare an existing evaluation with a different benchmark while retaining the original result.
- [ ] **Advanced evaluation insights** — Explore additional explanations and recommendations without making the core evaluation longer or more formal.

---

## Completion rule

An item should be checked only when it is implemented **and verified**. A partially implemented feature should remain unchecked. Update this checklist as development progresses, and keep the feature specification and implementation schedule as the references for requirements and development order.
