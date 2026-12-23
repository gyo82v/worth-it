# Worth It – Evaluation V2

## Step-by-Step Implementation Schedule

**Document purpose:** Ordered development plan for implementing the unified Worth It Evaluation V2 feature.  
**Related document:** `Worth-It-Evaluation-V2-Feature-Specification.md`  
**Status:** Planned; implementation has not started.  
**Platform:** Existing Worth It Expo / React Native application.

---

## 1. How to use this schedule

Implement the feature in the order below. Each phase has a goal, work items, dependencies and a completion checkpoint.

- Finish and validate a phase before moving to the next one.
- Inspect the existing project before creating or replacing files. Reuse working components, providers, calculation logic and navigation patterns wherever possible.
- Keep changes focused. Do not refactor unrelated parts of the app as part of this feature.
- Do not invent new scoring weights, formulas, data sources or default financial values. Verify existing behaviour and agreed requirements first.
- Keep calculation logic independent from React Native screens so it can be reused by Results, benchmark previews, History and Compare.
- Preserve the existing theme, language and UI conventions. Avoid adding dependencies unless a clear need is demonstrated.
- At the end of each phase, run the relevant TypeScript checks and a focused runtime review before proceeding.

The schedule is intentionally more detailed than a feature checklist. The separate implementation checklist should be used to track individual feature items as they are completed.

---

## 2. Recommended implementation order at a glance

| Phase | Main area | Depends on |
|---|---|---|
| 0 | Existing project audit and implementation plan | None |
| 1 | Domain model, calculation rules and data contracts | Phase 0 |
| 2 | Evaluation flow state and local draft behaviour | Phase 1 |
| 3 | Shared mobile UI building blocks | Phase 0–2 |
| 4 | National benchmark data and currency conversion | Phase 1 |
| 5 | Personalisation screen | Phase 1, 2, 4 |
| 6 | Evaluation Overview and section requirements | Phase 1–3, 5 |
| 7 | Financial section and live financial preview | Phase 1, 2, 4–6 |
| 8 | Career section | Phase 1–3, 6 |
| 9 | Satisfaction section | Phase 1–3, 6 |
| 10 | Additional Factors section | Phase 1–3, 6 |
| 11 | Scoring integration and Results screen | Phase 7–10 |
| 12 | Benchmark comparison, preview and Apply | Phase 4, 7, 11 |
| 13 | Detailed Review and editing from Results | Phase 7–12 |
| 14 | Sharing and share-card output | Phase 11–13 |
| 15 | Registered-user saving and Firebase integration | Authentication + Phase 1, 11, 13 |
| 16 | Full validation, accessibility, translations and release polish | Phase 0–15 |
| 17 | Future activation: Expenses, Goals and goal projections | Separate Expenses/Goals features + Phase 1, 4, 7, 11, 12, 15 |

Some work can be prepared earlier, but the recommended order keeps dependencies clear and reduces rework.

---

## Phase 0 – Audit the existing Worth It project

### Goal

Understand the current implementation before changing anything. Identify what can be reused from the completed Quick and Advanced evaluations and from the existing app architecture.

### Tasks

1. Inspect the current Expo Router route structure and identify the existing evaluation routes.
2. Inspect the current evaluation flow providers, state management and navigation patterns.
3. Review the completed Advanced Evaluation implementation, especially:
   - Financial calculation and period normalisation.
   - Career and Satisfaction scoring.
   - Priority weights and overall score calculation.
   - Additional Factors data and display rules.
   - Verdict thresholds and result presentation.
   - Shared evaluation UI components.
4. Review shared UI components and conventions, including `AppScreen`, `AppText`, buttons, cards, segmented controls, rating controls, inputs, dividers, icons and theme access.
5. Review the existing theme and i18n setup. Identify how new evaluation strings should be added.
6. Inspect Firebase configuration, current authentication work and any existing persistence patterns.
7. Inspect available sharing functionality and the existing approach for generating shareable images or content.
8. Review current tests and TypeScript scripts. Identify the smallest useful test approach for the new calculation modules.
9. Identify old Quick/Advanced evaluation pieces that can be reused, adapted or retired. Do not delete anything yet.

### Deliverable

A short technical map of the relevant routes, providers, components, types, schemas, calculation files and Firebase/authentication patterns. Record which existing pieces should be reused and which need replacement.

### Done when

- The existing calculation and weighting rules are understood.
- The current app architecture and relevant file locations are known.
- No working feature has been unnecessarily changed or removed.
- Any unresolved technical dependency is recorded before implementation begins.

---

## Phase 1 – Define the evaluation domain model and calculation contracts

### Goal

Establish the data structures and pure calculation boundaries before building the screens. This prevents UI components from owning business logic and makes benchmark changes reliable.

### Tasks

1. Define the core types for:
   - Evaluation priority: Money, Career Growth, Satisfaction and Balanced.
   - Evaluation currency.
   - Financial period: week, month and year.
   - Benchmark type: minimum accepted wage, cover expenses, national average and savings goal.
   - Section status and section completion.
   - Financial entries, job-related expense entries and custom monetary entries.
   - Career answers and academic/training selection.
   - Satisfaction answers.
   - Predefined and custom Additional Factors.
   - Evaluation inputs, calculation results, benchmark snapshots and share data.
2. Keep the four benchmark types in the domain model. The savings-goal benchmark must be architecturally supported, even if it is not selectable in the initial release until Goals and Expenses are available.
3. Define the evaluation record independently from its Firebase representation. The same domain model should work for registered and unregistered users.
4. Define the normalised financial representation used by the calculation engine. Income, expenses and hours must be converted to a consistent period and currency before calculating.
5. Define pure calculation functions for:
   - Period conversion and normalisation.
   - Effective net hourly earnings.
   - Resolving a benchmark to a required net hourly value.
   - Financial score calculation.
   - Career score calculation.
   - Satisfaction score calculation, including reverse scoring for stress.
   - Priority-based weighting and weight renormalisation.
   - Overall score and verdict calculation.
   - Required-section checks and evaluation completeness.
6. Preserve existing Advanced Evaluation scoring rules and weights wherever they match the agreed V2 behaviour. Retrieve the actual values from the project; do not make up replacement weights.
7. Define how a section with fewer than two answered criteria is excluded, and how optional completed sections affect the score.
8. Define snapshot types for benchmark data and calculation versions.
9. Add focused tests for the pure calculation functions, including boundary values and incomplete-section cases.

### Important rules to verify

- Financial is always required.
- Career is required for Career Growth and Balanced.
- Satisfaction is required for Satisfaction and Balanced.
- Career and Satisfaction each need at least two answered criteria when required.
- Missing optional sections are excluded, not treated as zero.
- Available section weights are renormalised.
- Additional Factors never change the main score.
- Equal effective hourly earnings and equal benchmark values must produce the same Financial score, regardless of benchmark type.

### Done when

- The core types and calculation interfaces are agreed and type-safe.
- Calculations can be tested without rendering a screen.
- Existing scoring behaviour has been compared with the V2 rules.
- Important examples and edge cases have passing focused tests.

---

## Phase 2 – Build the evaluation flow state and local draft behaviour

### Goal

Create one evaluation flow that works for both registered and unregistered users and preserves answers while users move between sections.

### Tasks

1. Create or adapt the evaluation flow provider/store using the app's existing state-management conventions.
2. Track:
   - Personalisation choices.
   - Financial answers and entries.
   - Career answers.
   - Satisfaction answers.
   - Additional Factors.
   - Section completion state.
   - Current active benchmark and its snapshot.
   - Current calculation result when available.
3. Support starting a new evaluation, updating an answer, returning to the Overview and editing a completed section.
4. Preserve the active evaluation as a local draft during the experience. Do not require authentication for draft state.
5. Ensure the draft is preserved if a user opens sign-in/registration from the Save action and returns after authentication.
6. Define explicit discard/reset behaviour when the user starts a new evaluation or chooses to discard the current one.
7. Do not automatically write evaluation data to Firebase in this phase.

### Done when

- Answers survive navigation between all evaluation screens.
- An unregistered user can complete the flow without an account.
- The active draft can be retained during an authentication hand-off.
- Starting or discarding an evaluation has predictable behaviour.

---

## Phase 3 – Create or adapt shared mobile UI building blocks

### Goal

Provide a consistent set of reusable interactions that make the evaluation feel like a modern mobile feature rather than a form.

### Tasks

1. Reuse existing shared UI components whenever they already meet the requirement.
2. Add or adapt only the necessary reusable pieces, such as:
   - Interactive selection card.
   - Section overview card with status and required/optional indicator.
   - Segmented control.
   - Five-value rating control with labels.
   - Selectable chip or option card.
   - Focused numeric amount/time entry.
   - Add-item row/action.
   - Compact information/help disclosure.
   - Consistent section header and footer/navigation actions.
   - Evaluation completeness indicator.
3. Ensure components support the existing theme system and both light and dark themes.
4. Provide selected, unselected, disabled, validation and accessibility states.
5. Avoid making a separate custom component for every individual question if an existing reusable interaction can handle it.
6. Avoid new animation or UI dependencies unless the existing stack cannot reasonably support the required interaction.

### Done when

- The required interactions can be assembled from reusable components.
- The components look and behave consistently across themes.
- Numeric controls remain precise and easy to use.
- No decorative/inert control is presented as interactive.

---

## Phase 4 – Prepare national benchmark data and currency conversion

### Goal

Build a trustworthy, versioned source of national net hourly benchmark data before exposing national averages in Personalisation.

### Tasks

1. Confirm the official or highly reliable source and its methodology for the initial country set.
2. Confirm which country/year combinations have comparable net earnings data. Do not use gross earnings as a substitute.
3. Use a clearly defined representative worker scenario, such as a single worker without children earning 100% of average earnings, where that is what the source provides.
4. Convert annual net earnings to the app's standard hourly reference using 2,080 hours per year (40 hours × 52 weeks).
5. Identify the official annual average exchange-rate source for converting the original benchmark currency into the user's selected currency.
6. Store the source value, original currency, reference year, standard annual hours, derived hourly amount, exchange-rate value/source, converted hourly amount and target currency.
7. Version the dataset so historical evaluations can retain their original benchmark snapshot.
8. Define how unavailable data is represented. Never fabricate missing country/year values or derive net earnings by applying an assumed tax rate to gross earnings.
9. Add a concise user-facing methodology disclosure.

### Done when

- The first supported country/year dataset is documented and validated.
- Currency conversion is repeatable and traceable.
- A national benchmark can be resolved into the selected evaluation currency.
- Missing or unsupported country data is handled honestly.

---

## Phase 5 – Build the Personalisation screen

### Goal

Let the user set up only the information needed to start the evaluation.

### Tasks

1. Add the four priority choices: Money, Career Growth, Satisfaction and Balanced.
2. Add the currency picker using the app's existing currency data and conventions.
3. Add the primary benchmark selection cards:
   - My minimum accepted wage.
   - Cover my expenses.
   - National average.
4. Keep the savings-goal benchmark supported by the model, but do not expose it as an active choice until the required Goals and Expenses integration is available. Do not show a non-functional option as selectable.
5. For My minimum accepted wage, collect a net hourly amount.
6. For Cover my expenses:
   - Use saved personal expense data if the Expenses area already exists and the user has configured it.
   - Otherwise allow a manual total monthly expense amount.
   - Do not insert an arbitrary default budget.
7. For National average, allow country and available reference-year selection. Preselect a reliable latest comparable dataset entry when appropriate.
8. Show only the extra controls relevant to the selected benchmark.
9. Add short, unobtrusive explanations and an information action for benchmark methodology.
10. Store all choices in the evaluation flow state.

### Done when

- The user can complete Personalisation without creating an account.
- Each active benchmark can be configured correctly.
- The selected currency is used consistently for subsequent financial values and benchmark display.
- No duplicate period selector appears here.

---

## Phase 6 – Build the Evaluation Overview and priority-based requirements

### Goal

Create the central screen that makes the evaluation feel flexible and gives users a clear view of what is required.

### Tasks

1. Add the four section cards: Financial, Career, Satisfaction and Additional Factors.
2. Display each section's brief description, icon and status.
3. Derive required/optional status from the selected priority:
   - Money: Financial required.
   - Career Growth: Financial and Career required.
   - Satisfaction: Financial and Satisfaction required.
   - Balanced: Financial, Career and Satisfaction required.
   - Additional Factors: always optional.
4. Make the user's priority-related required sections visually clear with a distinct indicator.
5. Add a compact completeness indicator based on the required sections.
6. Allow sections to be opened in any order.
7. Enable the Results action only when every required section is complete.
8. Return users to this Overview after completing or leaving an individual section.

### Done when

- All four priority configurations show the correct required/optional cards.
- Users cannot open Results before required sections are complete.
- Optional sections never block Results.
- The Overview accurately reflects in-progress and completed sections.

---

## Phase 7 – Implement the Financial section

### Goal

Implement the mandatory financial experience and its live hourly earnings preview.

### Tasks

1. Add the Week / Month / Year selector inside Financial only.
2. Make the selected period apply to both total net income and total committed hours.
3. Add focused numeric controls for:
   - Total net income.
   - Total committed hours.
4. Explain briefly that total committed time can include working hours, required unpaid overtime, required work-related activities and commuting time.
5. Add optional job-related expense items through an Add action. Each item must have a name, amount and frequency.
6. Keep personal living expenses out of this section.
7. Add optional custom financial entries for additional net income or job-related expenses. Make it clear that amounts already included in the total must not be entered again.
8. Normalise all financial entries and hours to the selected period before calculating.
9. Treat job-related expenses as the actual amount paid, including applicable taxes. Do not apply a second tax calculation.
10. Calculate effective net hourly earnings and update the live preview as the user edits values.
11. Display the selected benchmark value and a concise comparison in the preview.
12. Do not display the full overall score while the user is still editing Financial.
13. Validate that income is provided, hours are greater than zero and all entered values are valid.

### Done when

- The two required values are validated.
- Week/month/year affects income and hours together.
- Optional job-related expenses can be added, edited and removed.
- Period normalisation is consistent for income, hours and expenses.
- The live effective hourly earnings preview updates correctly.
- The Financial card's completion status is accurate.

---

## Phase 8 – Implement the Career section

### Goal

Add the predefined Career criteria using fast, mobile-friendly interactions.

### Tasks

1. Add Skill Development, Networking Opportunities and Curriculum Relevance as predefined subjective criteria.
2. Use the existing five-point rating approach, with short text labels.
3. Add Academic Credits / Formal Learning as a categorical selection, not a star rating.
4. Include options such as no formal learning, internal training, professional certification and recognised academic credits.
5. Retrieve and preserve the existing Career scoring mapping where it remains appropriate; confirm the scoring treatment of the categorical training option.
6. Require at least two answered criteria when Career is a required section.
7. Keep Career optional for Money and Satisfaction priorities.
8. Preserve partial answers if the user leaves the section before completing it.

### Done when

- Career answers can be added, changed and cleared.
- Academic/training options are not treated as ordinary star ratings.
- Career is required only for Career Growth and Balanced.
- A required Career section is complete after at least two valid criteria are answered.

---

## Phase 9 – Implement the Satisfaction section

### Goal

Add the predefined Satisfaction criteria using clear and approachable rating controls.

### Tasks

1. Add Colleagues, Management, Work-life Balance and Stress.
2. Use a five-point interactive rating control with understandable labels.
3. Phrase prompts so they work for both an existing job and a job the user has not started.
4. Reverse-score Stress so higher stress reduces the Satisfaction score.
5. Retrieve and preserve the existing Satisfaction scoring mapping where appropriate.
6. Require at least two answered criteria when Satisfaction is required.
7. Keep Satisfaction optional for Money and Career Growth priorities.
8. Preserve partial answers if the user leaves the section before completing it.

### Done when

- All four criteria work and preserve their answers.
- Stress is scored in the correct direction.
- Satisfaction is required only for Satisfaction and Balanced.
- A required Satisfaction section is complete after at least two valid criteria are answered.

---

## Phase 10 – Implement Additional Factors

### Goal

Allow the user to record extra benefits and drawbacks without making the section mandatory or changing the main score.

### Tasks

1. Add the agreed predefined benefits and employment-condition factors.
2. Use selectable options or chips rather than a long list of empty controls.
3. Apply positive or negative defaults where agreed.
4. Allow the user to choose the direction for factors whose meaning depends on personal circumstances, such as seasonal employment.
5. Add custom factors with a required name and Positive/Negative direction, plus an optional note.
6. Allow factors to be edited and removed.
7. Keep Additional Factors optional for every priority.
8. Exclude all Additional Factors from the main numerical score.

### Done when

- Predefined and custom factors can be added, edited and removed.
- Positive and negative direction is stored correctly.
- The section never blocks Results.
- Additional Factors have no effect on Financial, Career, Satisfaction or overall numerical scores.

---

## Phase 11 – Integrate scoring and build the Results screen

### Goal

Connect the completed sections to the calculation engine and deliver the main evaluation result.

### Tasks

1. Run the calculation engine only when all required sections are complete.
2. Calculate Financial, Career and Satisfaction section scores using the agreed existing scoring rules.
3. Exclude missing optional sections and renormalise the available weights.
4. Exclude a Career or Satisfaction section that has fewer than two answered criteria when it is optional.
5. Keep Additional Factors outside the main score.
6. Calculate the overall score and map it to the five agreed verdict ranges:
   - 0–19: Very poor.
   - 20–39: Poor.
   - 40–59: Fair.
   - 60–79: Good.
   - 80–100: Excellent.
7. Build the dynamic score card. The overall card treatment (background tint, border/accent, icon and text) must change with the verdict.
8. Show only score, verdict and priority in the main score card.
9. Add the section recap:
   - Financial score and effective net hourly earnings.
   - Career score only.
   - Satisfaction score only.
   - Not evaluated state for skipped sections.
10. Add the positive/negative Additional Factors recap.
11. Add the four actions: Edit evaluation, Save evaluation (registered users only), Share result and Return to homepage.
12. Display an evaluation completeness indicator or concise note so users understand which sections contributed to the score.

### Done when

- All priority combinations produce the correct included sections and weights.
- Missing optional sections are not treated as zero.
- The score, verdict and result card match the calculated value.
- Results remain understandable when only Financial was evaluated.
- The section recap and Additional Factors recap show accurate information.

---

## Phase 12 – Implement benchmark comparison, preview and Apply

### Goal

Allow users to experiment with another financial reference after seeing Results without silently overwriting the active result.

### Tasks

1. Add a clear Change Benchmark action from Results.
2. Let users select another available benchmark and configure its required details.
3. Reuse the same benchmark resolver and Financial calculation functions used by the original evaluation.
4. Recalculate the Financial score and overall score as a preview.
5. Keep Career and Satisfaction answers and scores unchanged.
6. Show the previous and previewed benchmark/result clearly enough that users understand what changed.
7. Provide Apply and Cancel/Discard Preview actions.
8. On Apply, update the active benchmark snapshot and recalculated scores.
9. On Cancel, restore the original active result without losing the user's original answers.
10. Ensure national benchmark previews use the user's selected currency and the stored reference-year conversion methodology.
11. For an already-saved evaluation, require an explicit Apply action before changing the stored record.

### Done when

- Benchmark preview does not overwrite the original active result.
- Cancel restores the original result.
- Apply updates the benchmark and recalculates the correct scores.
- Changing the benchmark never changes Career or Satisfaction answers/scores.

---

## Phase 13 – Implement the optional Detailed Review and quick editing

### Goal

Give interested users access to all answers without making answer review part of the main result journey.

### Tasks

1. Add a secondary View evaluation details action on Results.
2. Organise the review by Personalisation, Financial, Career, Satisfaction and Additional Factors.
3. Display the active benchmark and its source/snapshot details in an understandable way.
4. Allow the user to return directly to the relevant section to edit an answer.
5. Make benchmark editing especially quick from Results; do not require users to navigate through every evaluation section to change it.
6. Recalculate affected section and overall scores after edits.
7. For saved evaluations, distinguish local edits from the explicit action that persists changes to Firebase.

### Done when

- Detailed Review is optional and out of the main journey.
- Users can inspect all relevant answers.
- Users can jump directly to the section they want to edit.
- Edits update the appropriate scores without restarting the evaluation.

---

## Phase 14 – Implement sharing

### Goal

Make the result shareable for registered and unregistered users without exposing private evaluation information by default.

### Tasks

1. Define a dedicated share-data type. Do not pass the full evaluation/Firebase document directly to the share feature.
2. Include by default:
   - Overall score and verdict.
   - Priority.
   - Financial score.
   - Career and Satisfaction scores when evaluated.
   - Concise positive/negative factor summary where appropriate.
3. Add explicit user controls for including effective hourly earnings and, when available, the job title.
4. Never include personal expenses, savings goals, private notes, company details or location automatically.
5. Generate a visually attractive share card suitable for external apps and common screen sizes.
6. Ensure the share experience works without a Worth It account.
7. Handle share cancellation and platform errors gracefully.

### Done when

- Both registered and unregistered users can share.
- Default share content contains no private financial or personal details.
- Optional fields are only included when explicitly selected.
- The share card accurately reflects the active applied result, not an unapplied benchmark preview.

---

## Phase 15 – Implement registered-user saving and Firebase integration

### Goal

Allow authenticated users to explicitly save evaluations with optional job metadata while keeping the evaluation experience available to everyone.

### Dependency

Use the app's existing authentication system. If authentication has not yet been implemented, do not create a second or evaluation-specific authentication system. Coordinate this phase with the app-wide authentication work.

### Tasks

1. Confirm the existing auth provider/session state and use it to determine whether the user is registered and authenticated.
2. Show Save evaluation for authenticated users.
3. For unregistered users, show a sign-in/register-to-save action. Preserve the active evaluation during the authentication flow.
4. Open a separate Save Evaluation screen only for authenticated users.
5. Add optional fields:
   - Job title / role.
   - Company / employer.
   - Location.
   - Employment type.
   - Personal notes.
6. Allow saving without filling any metadata fields.
7. Define the Firestore document shape from the agreed domain model. Include input snapshots, result values, benchmark snapshot, schema version and calculation version.
8. Keep the Firebase representation separate from the in-memory UI state and separate from the share object.
9. Save only after the user explicitly confirms Save. Do not auto-save completed evaluations.
10. Restrict reads and writes to the authenticated owner using the project's Firebase security rules.
11. Handle loading, success, failure and retry states. Do not clear the local evaluation if saving fails.
12. Define explicit behaviour for edits to a previously saved evaluation. Do not silently overwrite saved data while the user experiments.

### Done when

- Unregistered users can complete, edit and share but cannot save to Firebase.
- Registered users can save explicitly.
- All metadata fields are optional.
- Firebase access is owner-restricted.
- The saved record contains enough information to explain and reproduce the historical result.
- Failed saves do not destroy the active evaluation.

---

## Phase 16 – Full validation, accessibility, translations and release polish

### Goal

Validate the complete feature as a coherent mobile experience rather than testing only individual screens.

### Functional test scenarios

Test at least these user paths:

1. Money priority, minimum accepted wage benchmark, Financial only.
2. Career Growth priority with Financial and Career completed.
3. Satisfaction priority with Financial and Satisfaction completed.
4. Balanced priority with Financial, Career and Satisfaction completed.
5. Optional Career or Satisfaction left empty.
6. Optional section with only one answer; it must not contribute a partial score.
7. Additional Factors added; the main score must remain unchanged.
8. Week, month and year period conversions.
9. Multiple job-related expenses with different frequencies.
10. Financial live preview updates when income, hours or expenses change.
11. National benchmark converted into the selected currency.
12. National data unavailable for a chosen country/year.
13. Benchmark preview cancelled and original result restored.
14. Benchmark preview applied and result recalculated.
15. Unregistered user completes and shares an evaluation.
16. Unregistered user starts authentication from Save and returns with the evaluation intact.
17. Registered user saves with all metadata blank.
18. Registered user saves with optional metadata.
19. Firebase save fails; local evaluation remains available.
20. User edits a completed evaluation and sees affected scores update.

### Quality checks

1. Run the project's TypeScript check.
2. Run focused tests for financial normalisation, benchmark resolution, section scoring, weight renormalisation, verdict thresholds and share-data privacy.
3. Test the main flows on the supported iOS and Android targets or the project's available development builds.
4. Review the UI in light and dark themes.
5. Check small and large device layouts, keyboard behaviour, scrolling and bottom actions.
6. Check accessibility labels, selected states, contrast and touch target sizes.
7. Add/update i18n keys using the app's established language setup. Avoid hard-coded screen text.
8. Review loading, validation, empty, unavailable-data and error states.
9. Check that the evaluation does not introduce unnecessary dependencies or regressions in unrelated app features.

### Done when

- All required scenarios pass.
- TypeScript checks pass.
- Focused calculation and privacy tests pass.
- The complete journey works on the target mobile platforms.
- Light/dark themes and supported language flows are reviewed.
- No known critical navigation, data-loss, scoring or privacy issue remains.

---

## Phase 17 – Future activation: Expenses, Goals and financial objective analysis

This phase is deliberately separate from the initial evaluation release. The initial evaluation should be architected so these additions do not require rewriting the Financial section or benchmark resolver.

### 17.1 Expenses integration

When the separate Expenses area is available:

1. Read the user's configured personal expenses with their recurrence and currency.
2. Convert them into the total required expense amount for the evaluation period.
3. Let the user select Cover my expenses without manually re-entering the total.
4. Snapshot the expense total and relevant source values used by the evaluation.
5. Preserve the ability to enter a manual total when no saved expenses exist.

### 17.2 Goals integration and fourth benchmark activation

When the Goals area is available:

1. Read the user's independently managed savings goals.
2. Allow the user to select one goal for an evaluation.
3. Use target amount, already-saved amount, target date/timeframe and currency.
4. Calculate the remaining goal amount and required periodic savings contribution.
5. Combine that contribution with personal expenses only for the selected savings-goal benchmark calculation.
6. Convert the result into a required net hourly benchmark using the evaluation's committed hours.
7. Snapshot the goal and expense values used.
8. Activate Reach my savings goal as a selectable benchmark only when all required data and calculations are available.

### 17.3 Financial objective insight on Results

Add a separate Results section that can answer:

- Can this job cover my personal expenses?
- Can this job help me reach my selected savings goal?
- How much estimated surplus remains each month?
- How much time would reaching the goal take at this estimated surplus?
- What net hourly earnings would be required to meet the goal by the target date?

Rules:

- This insight is separate from the main score unless the user selected the savings-goal benchmark.
- Do not show a time-to-goal estimate when the estimated available surplus is zero or negative.
- State that projections assume stable income and expenses and that the stated amount is allocated to the goal.
- Use snapshots so changes to the user's current Expenses or Goals records do not silently rewrite old evaluations.

### Done when

- Expenses and Goals remain separate user-facing app areas and data concepts.
- The goal benchmark uses one selected goal and the relevant personal expense total.
- Goal projections use transparent assumptions and handle zero/negative surplus safely.
- Historical evaluations retain the goal/expense snapshots used at the time.

---

## 3. Development checkpoints and working method

To keep implementation manageable, use these checkpoints throughout the project:

### Before each phase

- Confirm the previous phase's completion criteria are met.
- Identify the exact files that need to change.
- Agree on the smallest safe change set.
- Do not rewrite working components just to make the structure look different.

### After each phase

- Run `npx tsc --noEmit` (or the project's current TypeScript check command).
- Run only the focused tests relevant to the changed calculation or behaviour.
- Review the affected screen in the running app.
- Check that existing functionality has not regressed.
- Summarise what changed and identify the next phase before continuing.

### Testing approach

Prioritise small, understandable tests around pure calculation functions and important user flows. Avoid building a complicated test framework for its own sake. Where a test is difficult to understand, keep the test focused and explain what it verifies.

### Scope control

- Implement the initial evaluation release before activating the future Goals/Expenses functionality.
- Do not add custom Career or Satisfaction ratings in V1.
- Do not introduce numeric Additional Factors bonuses or penalties.
- Do not add gross salary or tax estimation.
- Do not add cost-of-living or purchasing-power adjustments.
- Do not require account creation to evaluate or share.
- Do not add unrelated History, Compare, Profile or app-wide redesign work inside this feature unless a necessary integration point has to be prepared.

---

## 4. Final implementation outcome

The initial Evaluation V2 release is complete when a registered or unregistered user can start an evaluation, select a priority and benchmark, enter net income and total committed hours, complete the sections required by their priority, receive a clear and correctly calculated result, edit the evaluation, compare and apply another benchmark, and share the result. Registered users can additionally save the evaluation explicitly with optional job metadata.

The architecture must also be ready for the later integration of personal Expenses, savings Goals, the fourth savings-goal benchmark and financial objective projections without requiring a redesign of the evaluation flow or calculation engine.

---

**End of implementation schedule.**
