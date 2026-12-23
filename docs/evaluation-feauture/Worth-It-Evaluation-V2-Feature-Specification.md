# Worth It – Evaluation V2

## Feature Specification

**Document purpose:** Source-of-truth product specification for the unified Worth It evaluation feature.  
**Status:** Product structure agreed; detailed implementation and scoring validation to follow.  
**Scope:** Evaluation experience, financial benchmarks, section scoring, results, sharing and saving.  
**Platform context:** Worth It is a mobile app. The evaluation must feel like a native, modern mobile experience rather than a web form or job application.

---

## 1. Product vision

The evaluation helps a user understand whether a job opportunity is financially and personally attractive.

The experience must be:

- **Quick to start:** users can evaluate a job without creating an account.
- **Flexible:** Financial is always required; Career and Satisfaction requirements depend on the selected priority; Additional Factors are always optional.
- **Interactive:** use cards, selectable options, chips, segmented controls and focused numeric entry instead of long forms.
- **Immediately useful:** provide a live financial preview while the user enters financial information.
- **Understandable:** explain the benchmark and result without overwhelming the user with text.
- **Reusable:** the same evaluation can be edited, saved, shared and compared against another financial benchmark.

The user should feel that Worth It is helping them explore a job opportunity, not asking them to complete an assessment.

### Core product principles

1. Financial is always mandatory.
2. The user's selected priority determines whether Career and/or Satisfaction are also mandatory.
3. Additional Factors never block the result and do not affect the main numerical score.
4. Missing optional sections are excluded from the calculation, not treated as zero.
5. The evaluation is available to registered and unregistered users.
6. Firebase saving is available only to registered users and only after an explicit Save action.
7. A user can change the financial benchmark after seeing the result, preview the recalculation and apply it deliberately.
8. The result should be visually clear and satisfying, without requiring the user to review every answer.

---

## 2. Main user journey

The main journey is:

1. Homepage
2. Personalisation
3. Evaluation Overview
4. Financial, Career, Satisfaction and Additional Factors sections
5. Results

The Detailed Review, Benchmark Comparison and Save Evaluation experiences are secondary screens or flows accessed from Results. They are not mandatory steps in the main journey.

### 2.1 Homepage

- Provide an obvious action to start a new evaluation.
- Registered users may also be able to access their saved evaluations through the app's separate History functionality.
- Starting an evaluation must not require authentication.

### 2.2 Personalisation

The Personalisation screen is a short setup experience, not a long form.

It contains:

- **Priority:** Money, Career Growth, Satisfaction or Balanced.
- **Currency:** the currency in which the user wants to evaluate the job and see financial values.
- **Primary financial benchmark:** one of the four benchmark strategies described in Section 4.
- Any additional value required by the selected benchmark, such as a minimum accepted hourly wage, a manually entered monthly expense total or a selected savings goal.

The selected priority, currency and primary benchmark are stored with the evaluation.

The Personalisation screen does **not** contain the week/month/year selector. That selector belongs only in the Financial section because it applies to financial income and time values, not Career, Satisfaction or Additional Factors.

The Personalisation screen should show only the options relevant to the selected benchmark. Use concise explanations and avoid long methodology text. More detailed benchmark information can be opened through a small information action.

### 2.3 Evaluation Overview

The Overview is the central navigation point for the evaluation. It contains four interactive section cards:

1. Financial
2. Career
3. Satisfaction
4. Additional Factors

Each card should show:

- An icon and clear section title.
- A brief explanation of what the section measures.
- Its status: Not started, In progress or Completed.
- Whether it is Required or Optional for the selected priority.

The required indicator must be especially clear when Career or Satisfaction is required because of the user's priority. A selected-priority icon or label should distinguish it from an ordinary optional section.

The Overview also contains:

- A compact evaluation-completeness indicator.
- A clear action to view results when all required sections are complete.
- A persistent or easily accessible way to return to the Overview from an individual section.

Users may open sections in any order. The app only unlocks the result when all sections required by the selected priority are complete.

#### Required sections by priority

| Selected priority | Required sections | Optional sections |
|---|---|---|
| Money | Financial | Career, Satisfaction, Additional Factors |
| Career Growth | Financial, Career | Satisfaction, Additional Factors |
| Satisfaction | Financial, Satisfaction | Career, Additional Factors |
| Balanced | Financial, Career, Satisfaction | Additional Factors |

Financial is mandatory for every priority. For Balanced, both Career and Satisfaction are required.

### 2.4 Individual section experience

Each card opens a focused section experience. Sections should not feel like stages in a long questionnaire.

- Keep each screen focused on one section or task.
- Use progressive disclosure: show optional details only when the user asks to add them.
- Use clear selected, unselected, completed and validation states.
- Provide concise explanations near the relevant control.
- Preserve entered values when users move between sections.
- Make it easy to return to the Overview and edit another section.

---

## 3. Mobile interaction and visual design requirements

The evaluation must feel like a mobile app feature, not a web app form.

### Preferred interaction patterns

Use the following where appropriate:

- **Selection cards:** priorities, benchmark choices and larger choices.
- **Segmented controls:** week/month/year, yes/no and small sets of options.
- **Selectable chips:** benefits, contract types and optional categories.
- **Interactive ratings:** five clearly labelled selectable values for subjective ratings.
- **Add-item actions:** for optional expenses, custom financial values and Additional Factors.
- **Focused numeric entry:** for money and time values that require precision.
- **Bottom sheets or compact selection panels:** for short choices that do not need a full screen.

Classic numeric input is acceptable where precision is important, especially for income, hours, expense amounts and manually entered benchmark values. It should be visually integrated into the mobile experience rather than presented as a long list of form fields.

### Design rules

- Avoid displaying every optional field at once.
- Do not use sliders for precise money or working-hour values.
- Do not open a full-screen form for every small choice.
- Use clear icons, typography, spacing and visual grouping.
- Make tap targets comfortable for mobile use.
- Provide visible selected states and accessible text labels.
- Do not rely on colour alone to communicate status or score meaning.
- Support the app's light and dark themes.
- Keep the interface visually modern, friendly and approachable without making the subject matter feel trivial.

---

## 4. Financial benchmark system

The user selects **one primary financial benchmark** in Personalisation. The selected benchmark is the reference used to calculate the Financial score.

The four benchmark strategies are:

1. My minimum accepted wage
2. Cover my expenses
3. National average
4. Reach my savings goal

The first three are part of the initial evaluation capability. The savings-goal benchmark must be represented in the architecture but its full activation depends on the Goals and Expenses areas being available.

All benchmark comparisons use **net hourly earnings** in the currency selected by the user.

### 4.1 My minimum accepted wage

Purpose: answer, "What is the minimum net hourly amount I personally want to accept?"

- The user enters one amount per hour.
- The amount is net, not gross.
- This is the single manually entered wage benchmark.
- Do not create a separate Custom Benchmark option. It would duplicate this behaviour.
- The benchmark is compared with the job's effective net hourly earnings after job-related expenses.

### 4.2 Cover my expenses

Purpose: answer, "How much must this job provide per hour for me to cover my personal expenses?"

The benchmark uses the user's **personal living expenses**, such as rent, groceries, bills and subscriptions.

These are separate from job-related expenses. Personal expenses are not deducted directly from the job's income calculation; instead, they determine the income requirement used by this benchmark.

Data source:

- Use the user's saved personal expenses when the Expenses area is available and the user has configured them.
- If no saved expense data is available, allow the user to enter a total monthly expense amount manually.
- Do not silently insert a default budget such as €1,000 or €1,500.
- Do not invent personal expenses or assume the user has zero expenses when the user selected this benchmark.
- Snapshot the amount used for the evaluation so later edits to the user's Expenses area do not silently change an existing evaluation.

Calculation concept:

1. Normalise the user's personal expense total to the Financial evaluation period.
2. Divide that period's required amount by the user's total committed hours for the same period.
3. Compare the resulting required net hourly amount with the job's effective net hourly earnings.

### 4.3 National average

Purpose: answer, "How does this job compare with an indicative national average net hourly earning?"

The user selects the benchmark country and, where the dataset permits, the reference year. The latest reliable comparable year can be preselected, but the country/reference must be visible and changeable. The benchmark can also be changed from Results using the preview-and-apply flow in Section 11.

The national benchmark must:

- Be net, never gross.
- Represent a standard full-time worker.
- Use a consistent reference of 40 hours per week, or 2,080 hours per year, for the app's hourly standardisation.
- Be expressed as net hourly earnings.
- Be converted into the currency selected by the user.
- Exclude personal expenses, job-related expenses, cost of living, purchasing-power adjustments and other personal factors.

#### Data methodology

Prefer official or highly reliable published net-earnings datasets. A suitable source may publish modelled annual net earnings for a clearly defined representative worker (for example, a single worker without children earning 100% of average earnings).

The app must not take a gross salary and apply an invented or generic tax estimate to create a net benchmark. If a reliable net measure is unavailable for a country/year, do not fabricate one. Make unavailable benchmark choices clear and provide another benchmark option.

Where an official annual net full-time earnings value is available, the app's standard hourly reference is:

`Annual net earnings / 2,080 standard annual hours`

This is an app-defined full-time hourly standardisation. It must not be presented as a claim that every job in that country has exactly 40 contractual hours per week.

The same hourly benchmark applies to users working full-time or part-time. There is no need for separate 40-hour and 20-hour national benchmarks. The user's own working hours are already captured in their Financial section.

#### Currency conversion

- Convert the benchmark from its original currency into the user's selected evaluation currency.
- Prefer the annual average exchange rate for the benchmark's reference year, using a reliable official exchange-rate source.
- Do not use a live exchange rate for historical benchmark snapshots.
- Store the original amount and currency, the exchange rate, the exchange-rate source, the converted amount and the target currency.
- Show the original country, reference year and original currency in the benchmark explanation.

#### Benchmark disclosure

Use a short, unobtrusive explanation, for example:

> Indicative national average based on a standard full-time worker. It may differ by region, occupation, experience and personal circumstances, and does not account for cost of living or individual expenses.

The UI should identify the data year and source. Do not describe the value as the salary that every worker in the country should expect to earn.

### 4.4 Reach my savings goal

Purpose: answer, "What hourly earnings would I need to cover my expenses and save enough to reach this goal by my target date?"

This is the fourth benchmark strategy and must be planned for in the data model and calculation architecture. Full activation depends on the Goals and Expenses areas being implemented.

Savings goals and personal expenses remain independent records and independent parts of the app:

- An expense describes money the user spends to maintain their lifestyle.
- A savings goal describes something the user wants to save money for.
- A savings goal is not an expense and must not be stored or displayed as one.

For this benchmark only, the calculation combines two independent requirements:

1. The personal expense amount that the user needs to cover.
2. The monthly savings contribution needed to reach the selected goal by its target date.

The user selects one goal for an evaluation. A goal should provide:

- Goal name.
- Target amount.
- Amount already saved.
- Target date or target timeframe.
- Currency.

Calculate the remaining goal amount and the required monthly savings contribution. Combine that contribution with the user's personal expense total, normalise to the evaluation period, and divide by the user's committed hours for that period to derive the required hourly benchmark.

If the selected goal does not have a target date/timeframe, ask the user to provide one. If personal expenses are not configured, ask for a manual total rather than assuming zero or inserting a default budget.

The goal benchmark must preserve a snapshot of the goal and expense values used. Later changes to the Goals or Expenses areas must not silently alter an existing evaluation.

### 4.5 Benchmark consistency rules

- Exactly one benchmark is active for the Financial score at a time.
- All benchmark values resolve to a required net hourly amount in the selected evaluation currency.
- If two benchmark choices produce the same hourly value, they must produce the same Financial score.
- The benchmark type explains the user's chosen reference; it must not introduce a different scoring curve merely because it has a different name.
- The benchmark is not itself a second score. It is the reference used to calculate the Financial score.
- Benchmark data and any conversion values must be snapshotted with the evaluation.

---

## 5. Financial section

Financial is required for every priority and is the only section that contains mandatory financial values.

### 5.1 Required values

Only two values are mandatory:

1. **Total net income** for the selected period.
2. **Total committed hours** for the same period.

Income is always take-home net income. The app does not ask users to enter gross income and does not calculate income tax.

### 5.2 Period selector

- Provide Week, Month and Year.
- Place the selector inside the Financial section, immediately before the income/time values.
- The selected period applies to both income and total committed hours.
- Do not add a second period selector in Personalisation or other sections.
- Provide useful conversions or guidance so users do not have to calculate monthly or yearly working hours themselves.

Optional job-related expense items may have their own recurrence/frequency. Normalise them to the selected Financial period before calculating.

### 5.3 Total committed hours

Use the concept **Total time committed** rather than implying that only contracted working hours matter.

The value should account for relevant time connected to accepting and performing the job, including:

- Actual working hours.
- Required unpaid overtime.
- Required work-related activities outside normal working hours.
- Commuting time.

Provide a short explanation beside the value. Do not turn the explanation into another required question.

### 5.4 Job-related expenses

Only expenses caused by the job are included in the Financial section, for example:

- Commuting and transport costs.
- Work-related meals.
- Equipment or supplies required for the job.
- Other additional costs caused by accepting or performing the job.

Rules:

- These are optional; no job-related expense defaults to zero.
- Amounts represent the total amount the user actually pays, including applicable taxes.
- The app does not calculate or separately remove tax from expense values.
- Each expense can have its own frequency and must be normalised to the selected Financial period.
- Personal living expenses such as rent, groceries and subscriptions do not belong in this list.

### 5.5 Custom financial values

Retain the ability to add custom financial values.

- A custom monetary income item can represent additional net earnings or cash amounts relevant to the job.
- A custom expense item represents an additional job-related cost.
- Each item has a name, amount and frequency/period where needed.
- Custom items are optional and should be added through an Add action rather than displayed as empty fields.
- Avoid double-counting an amount that is already included in Total net income or another expense.
- Non-cash benefits should normally be represented in Additional Factors rather than treated as cash income, unless the calculation rules explicitly define a reliable monetary value.

### 5.6 Live financial preview

Provide a live preview while the user edits the Financial section.

The preview should focus on:

- Effective net hourly earnings after job-related expenses.
- The selected benchmark value.
- A concise comparison with the benchmark, where useful.

Do not display or constantly recalculate the complete overall Worth It score while the user is still editing the Financial section. The detailed overall result belongs on Results after all required sections are complete.

### 5.7 Financial calculation concept

For the selected period:

`Effective net hourly earnings = (total net income - job-related expenses) / total committed hours`

All income and expense values must first be normalised to the same period and currency. Total committed hours must be greater than zero.

The exact Financial score mapping from benchmark comparison to a 0–100 score must be checked against and, where possible, reused from the existing advanced evaluation calculation. Do not invent a new scoring curve during UI implementation without explicitly reviewing it.

---

## 6. Career section

Career is optional for Money and Satisfaction priorities. It is required for Career Growth and Balanced priorities.

Retain predefined criteria for V1. Do not introduce user-defined custom rating criteria in this version.

### 6.1 Criteria

The section should retain these concepts:

- Skill development.
- Networking opportunities.
- Curriculum relevance.
- Academic credits and recognised training.

Use interactive five-point ratings for subjective criteria such as skill development, networking and curriculum relevance.

### 6.2 Academic credits and formal learning

Academic credits must not be forced into the same star-rating interaction as the subjective criteria. It is a categorical learning/qualification opportunity.

Use selectable options or cards, for example:

- No formal learning.
- Internal training.
- Professional certification.
- Academic credits recognised by an educational institution.

The final option labels and the corresponding calculation mapping must be defined when the scoring implementation is reviewed. Do not treat academic credits as identical to ordinary satisfaction ratings.

### 6.3 Completion rule

A required Career section needs at least two answered criteria. It is not necessary to answer every criterion.

For an optional Career section, fewer than two answered criteria must not create a partial score that is treated as zero. The section should be shown as incomplete/not included until it meets the minimum.

---

## 7. Satisfaction section

Satisfaction is optional for Money and Career Growth priorities. It is required for Satisfaction and Balanced priorities.

Retain these predefined criteria for V1:

- Colleagues.
- Management.
- Work-life balance.
- Stress.

Use an interactive five-point rating control with clear labels and visual feedback. Emoji may be used where they improve clarity, but the selected value must also have a text label.

Stress is reverse-scored: a higher reported stress level must reduce the Satisfaction score rather than increase it.

Questions and descriptions should work for both an existing job and a job the user has not started yet. Where appropriate, phrase them as an assessment or expectation.

### Completion rule

A required Satisfaction section needs at least two answered criteria. It is not necessary to answer all four.

For an optional Satisfaction section, fewer than two answered criteria must not create a partial score that is treated as zero. The section should be shown as incomplete/not included until it meets the minimum.

---

## 8. Additional Factors section

Additional Factors is always optional and never prevents the user from seeing Results.

It contains job benefits and drawbacks that do not fit naturally into the Financial, Career or Satisfaction rating sections.

### 8.1 Predefined factors

Examples include:

- Paid holidays.
- Pension contributions.
- Health insurance.
- Free meals.
- Accommodation.
- Relocation assistance.
- Contract stability or contract type.
- Other relevant employment benefits or drawbacks.

Some factors have a default positive or negative treatment. Other factors depend on the user's circumstances and must let the user choose the direction.

For example, a permanent contract may normally be positive, while seasonal work may be positive or negative depending on the user's plans.

### 8.2 Custom factors

Allow users to add custom factors with:

- A short name/description.
- A required Positive or Negative selection.
- An optional explanation or note.

Use an Add action rather than displaying multiple empty custom fields.

### 8.3 Scoring rule

Additional Factors do **not** affect the main numerical score in this version.

Display them separately as positive and negative contextual information on Results. Do not add arbitrary numerical bonuses or penalties for them.

---

## 9. Scoring and result calculation

The main evaluation score remains on a 0–100 scale and is influenced by:

- Financial.
- Career.
- Satisfaction.

Additional Factors are excluded from the main score.

### 9.1 Priority weighting

The selected priority controls the relative weighting of Financial, Career and Satisfaction.

Reuse the existing advanced evaluation weighting and calculation approach wherever possible. The exact numerical weights must be retrieved from the existing implementation and documented/validated during implementation planning rather than invented in this product specification.

### 9.2 Missing optional sections and weight normalisation

- A section that is not required and has not been completed is excluded from the overall score.
- The remaining included section weights are renormalised so their total is 100%.
- Missing sections must never be treated as zero.
- A section with fewer than two answered criteria is not included in the overall score.
- Required sections must meet their minimum completion criteria before Results are available.
- If a user completes an optional section to the minimum threshold, it can contribute according to the selected priority weights.

The Results screen should make evaluation completeness clear so the user understands whether the score is based on Financial alone or includes Career and Satisfaction as well.

### 9.3 Result labels and thresholds

Use the agreed five-level result system instead of the phrase "Worth it" as the score verdict.

| Score | Verdict | Visual direction | Icon direction |
|---:|---|---|---|
| 0–19 | Very poor | Red | Thumbs down / warning |
| 20–39 | Poor | Orange | Thumbs down |
| 40–59 | Fair | Yellow | Neutral / minus-circle |
| 60–79 | Good | Green | Thumbs up |
| 80–100 | Excellent | Purple | Crown / sparkles |

The labels and thresholds are the agreed starting point. Keep the terminology short and translate it naturally in supported app languages rather than translating word-for-word.

### 9.4 Result card

The overall score card must change its overall visual treatment according to the result level, not just the colour of the score number.

It should contain only:

- The numerical score.
- The verdict label.
- The user's priority.

Use a coordinated tinted background, border/accent, icon and text treatment. Keep the colours visually pleasing rather than excessively saturated. Support light and dark themes and do not rely on colour alone to communicate the result.

---

## 10. Results screen

Results should be concise, visually rewarding and easy to understand.

### 10.1 Main score section

Display the dynamic score card described in Section 9.4. Do not add lengthy explanations, progress-point lines or unrelated statistics inside this card.

### 10.2 Section recap

Display:

- **Financial:** Financial score and effective net hourly earnings.
- **Career:** Career score only.
- **Satisfaction:** Satisfaction score only.

If an optional section was skipped or did not meet the minimum answer threshold, show a clear "Not evaluated" state rather than a zero score.

### 10.3 Additional Factors recap

Show selected positive and negative factors with clear icons and visual distinction. Keep the summary short. Longer notes belong in the Detailed Review.

### 10.4 Main actions

Provide:

1. Edit evaluation.
2. Save evaluation (registered users only).
3. Share result.
4. Return to homepage.

Editing must be quick. The user should be able to return directly to the relevant section or benchmark control without restarting the evaluation.

### 10.5 Optional financial objective insight (future activation)

When Expenses and Goals are available, Results may show a separate personal financial objective insight, such as:

- Whether the job can cover the user's personal expenses.
- Whether the job can support the selected savings goal.
- The estimated monthly surplus available for the goal.
- The estimated time to reach the goal.
- The net hourly earnings required to reach a target by its target date.

This is an additional insight, not a bonus or penalty added to the main score. Clearly state the assumptions, including that the projection assumes income and expenses remain stable and that the estimated surplus is allocated to the selected goal.

The full calculation and UI are deferred until the Expenses and Goals areas are implemented. The data model must be prepared for it now.

---

## 11. Benchmark comparison after evaluation

Users can change the financial benchmark after viewing Results. This is an important feature, not merely an edit hidden in the Detailed Review.

### Behaviour

1. The original result is calculated using the selected benchmark.
2. The user opens the benchmark comparison control from Results.
3. The user selects another available benchmark, such as another country's national average or their minimum accepted wage.
4. The app recalculates the Financial score and overall score immediately as a preview.
5. The preview clearly shows the new benchmark and the resulting score.
6. The user chooses Apply or Cancel/Discard Preview.
7. Applying the new benchmark updates the active evaluation's benchmark snapshot and recalculates the Financial and overall scores.

Career and Satisfaction scores and answers do not change when the benchmark changes.

Do not silently overwrite the original active result before the user applies the preview. For saved evaluations, changes must be explicitly applied by the user before the stored evaluation is updated.

### Country comparison

The user can compare a national benchmark from another country, but the displayed benchmark is converted into the user's selected currency. The benchmark remains a net hourly reference and is not adjusted for cost of living or purchasing power.

---

## 12. Detailed Review

The Detailed Review is optional and is not a mandatory step in the main journey.

Access it from Results through a secondary action such as "View evaluation details".

It may show:

- All Financial values and job-related expense items.
- The active benchmark, country/year/source or personal benchmark values.
- All Career answers.
- All Satisfaction answers.
- All Additional Factors and notes.
- The calculation breakdown and weight snapshot.

Most users should be able to understand the main result without opening this screen.

---

## 13. Saving and registered-user metadata

Evaluation must work for all users, registered or not.

### 13.1 Unregistered users

Unregistered users can:

- Start and complete an evaluation.
- See Results.
- Edit the evaluation.
- Compare and preview other available benchmarks.
- Share the result.

They cannot save evaluations to Firebase.

Preserve their active evaluation as a local draft during the experience. If they choose to sign in/register to save, preserve the current evaluation through authentication so they do not have to start again. Do not automatically upload the evaluation to Firebase.

### 13.2 Registered users

Registered users can save an evaluation only after explicitly pressing Save.

Do not auto-save completed evaluations to Firebase.

When the user presses Save, open a separate Save Evaluation screen. This screen is not shown to unregistered users.

### 13.3 Save Evaluation screen

All metadata fields are optional:

- **Job title / role** (one field; do not create duplicate Job Title and Position fields).
- Company / employer.
- Location.
- Employment type (for example permanent, fixed-term, temporary/seasonal or self-employed).
- Personal notes.

The user must be able to save without filling in any of these fields.

These fields are saved as evaluation metadata. They are not part of the score calculation.

### 13.4 Editing and saving an existing evaluation

- Users can edit an evaluation from Results.
- Changes to financial values or the benchmark recalculate the relevant scores.
- Changes to Career or Satisfaction recalculate their section and overall scores.
- Preserve the original benchmark and calculation snapshots until the user applies a change.
- For a saved evaluation, persistence of edits must follow an explicit user action; do not silently rewrite saved data while the user is experimenting.

---

## 14. Sharing

Sharing is available to registered and unregistered users.

Use a separate, purpose-built share object. Do not share the full Firebase evaluation document.

### Default share content

- Overall score.
- Verdict.
- Priority.
- Financial score.
- Career score, if evaluated.
- Satisfaction score, if evaluated.
- Positive/negative factor summary, where useful.

### Privacy controls

- Do not automatically share personal expenses, savings goals, notes, company details or other private inputs.
- Effective hourly earnings should be included only through an explicit user-controlled option.
- If a saved job title exists, allow the user to choose whether to include it.
- Do not automatically include company name or location.

The share card should be visually attractive and readable when shared outside the app. The share format should not require the recipient to have a Worth It account.

---

## 15. Conceptual data and persistence requirements

The final TypeScript interfaces and Firestore structure will be defined during implementation planning. This section establishes the required concepts and relationships.

### 15.1 Evaluation record

A saved evaluation should contain conceptually:

**Metadata**

- Evaluation ID.
- Owner UID.
- Created and updated timestamps.
- Schema version.
- Calculation version.
- Optional job title/role, company, location, employment type and notes.

**Personalisation**

- Selected priority.
- Selected currency.
- Selected benchmark type.
- Benchmark snapshot and source information.

**Financial**

- Net income amount and selected period.
- Total committed hours for the same period.
- Job-related expense entries and their frequencies.
- Optional custom monetary income and expense entries.
- Normalised totals.
- Effective net hourly earnings.
- Financial score.

**Career**

- Predefined criterion answers.
- Academic/training selection.
- Career score.

**Satisfaction**

- Predefined rating answers.
- Satisfaction score.

**Additional Factors**

- Selected predefined factors.
- Custom factors, direction and optional notes.

**Result**

- Overall score.
- Verdict.
- Priority.
- Section scores.
- Applied section weights/weight snapshot.
- Evaluation completeness information.

### 15.2 Benchmark snapshot

Store enough information to reproduce and explain the benchmark used at the time of evaluation.

For a national average, include:

- Country.
- Reference year.
- Original annual net earnings value.
- Original currency.
- Standard annual hours used for hourly conversion.
- Derived original-currency hourly amount.
- Exchange-rate value and source.
- Converted hourly amount.
- Target evaluation currency.
- Statistical source and concise methodology/definition.

For a personal benchmark, include the entered or derived hourly value and a snapshot of the source values used to calculate it.

For an Expenses or Goal benchmark, store the personal expense/goal totals and relevant frequencies/dates used. Do not rely only on a live reference to the user's current Expenses or Goals records.

### 15.3 Versioning

Store both a schema version and calculation version. Future changes to the data structure or scoring formula must not silently alter the meaning of historical results.

### 15.4 Access and privacy

Saved evaluations belong to the authenticated user who saved them. Firebase access must be restricted to the owner according to the app's authentication and security rules.

### 15.5 Separate share object

Build a simplified share representation from the evaluation result. Do not use the full saved evaluation object as the share payload.

---

## 16. Future functionality and dependencies

The following functionality is part of the longer-term Worth It direction. It should be considered when designing the data model, but it does not all need to be active in the initial evaluation release.

### 16.1 Expenses area integration

The separate Expenses area will allow users to manage personal living expenses. The evaluation's Cover my expenses benchmark will use the saved expense total when available, with a manual monthly total as a fallback.

### 16.2 Goals area integration

The separate Goals area will allow users to manage savings goals independently from expenses. The evaluation's Reach my savings goal benchmark will allow one goal to be selected and will combine its required monthly savings contribution with the user's personal expense requirement for the benchmark calculation.

### 16.3 Goal progress projection

After evaluation, calculate an indicative monthly surplus:

`Estimated monthly surplus = net monthly job income - monthly job-related expenses - monthly personal expenses`

When the surplus is positive, an indicative time-to-goal can be calculated from the remaining goal amount and the amount assumed to be allocated to that goal each month.

If the surplus is zero or negative, do not display a misleading time estimate. Explain that the evaluated job does not currently leave an estimated surplus for the selected goal and, where possible, show the net hourly earnings needed to meet the target date.

Clearly disclose that projections assume stable income/expenses and the chosen allocation of surplus. This insight does not change the main score unless the user selected the savings-goal benchmark.

---

## 17. Explicit exclusions for the initial evaluation release

Unless separately agreed during implementation planning, do not add the following to the initial evaluation release:

- Mandatory registration before an evaluation.
- Automatic Firebase saving.
- Personal rent, groceries and other living expenses as direct deductions from job income.
- Gross-income calculations or tax estimation.
- Cost-of-living or purchasing-power adjustments to national averages.
- Separate national full-time and part-time hourly benchmarks.
- Custom Career or Satisfaction rating criteria.
- Numerical bonus/malus adjustments from Additional Factors.
- A mandatory Detailed Review stage.
- A long sequence of form pages that users must complete regardless of priority.
- Arbitrary default personal budgets.

---

## 18. Product acceptance criteria

The evaluation feature is considered aligned with this specification when all the following are true:

- A user can start and complete an evaluation without registering.
- Personalisation captures priority, currency and one primary financial benchmark.
- The week/month/year selector appears only in Financial and applies to income and total committed hours.
- Income is net and job-related expenses are entered as actual paid amounts, including applicable taxes.
- Personal expenses are kept separate from job-related expenses.
- The Overview contains four interactive section cards with accurate required/optional indicators.
- Required sections follow the selected priority, including both Career and Satisfaction for Balanced.
- Career and Satisfaction each require at least two answered criteria when required.
- The user can reach Results without completing optional sections.
- Missing optional sections are not treated as zero; included section weights are renormalised.
- Additional Factors are optional and do not change the main score.
- The result card uses the agreed five score levels and changes its overall visual treatment with the verdict.
- Results include the agreed section recap and actions.
- The user can preview a different benchmark and explicitly apply or discard it.
- Unregistered users can edit and share but cannot save to Firebase.
- Registered users save only after pressing Save and can add optional job metadata.
- The Detailed Review is optional and out of the main flow.
- Benchmark data, conversion values, inputs and calculation versions are snapshotted so saved historical results remain explainable.
- The interface feels like a modern mobile feature, not a web form or job application.

---

## 19. Items to verify during technical planning

These items do not change the agreed product structure. They must be inspected or specified before implementation:

1. Retrieve the exact existing advanced evaluation scoring formulas and priority weights; preserve them where possible.
2. Confirm how the existing Financial score maps a benchmark comparison to 0–100 and validate it against the four benchmark types.
3. Finalise the Career academic/training option values and scoring mapping.
4. Confirm the national net-earnings dataset and country coverage available for the first release. Never substitute gross data or fabricate unavailable values.
5. Define the benchmark dataset update process and the official annual exchange-rate source.
6. Finalise the exact TypeScript types and Firestore document shape, including benchmark snapshots and versioning.
7. Confirm how an explicitly applied benchmark change updates an already-saved evaluation.
8. Confirm the navigation and local-draft behaviour using the app's existing Expo Router, providers and state-management patterns.
9. Confirm the share-card rendering and which financial details are opt-in.

These are implementation specifications and validation tasks, not reasons to add more product screens or change the agreed user journey.

---

**End of specification.**
