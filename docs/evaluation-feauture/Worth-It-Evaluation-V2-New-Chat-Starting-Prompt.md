# Worth It – Evaluation V2

## Comprehensive New-Chat Starting Prompt

> **How to use this document:** Start a new ChatGPT conversation for the implementation of Worth It Evaluation V2. Attach the three companion Markdown documents listed below, then paste the prompt in Section 1. The three companion documents are the agreed product and development references; this prompt supplies the working context and instructions for the new conversation.

---

# 1. Copy and paste this prompt into the new chat

I want to start implementing the **unified Evaluation V2 feature** in my existing Worth It Expo application.

This is a substantial feature and I want to build it carefully, in small, understandable steps. Please read this prompt and the three attached Markdown documents before proposing implementation changes.

## 1.1 Required reference documents

I am attaching these three documents:

1. `Worth-It-Evaluation-V2-Feature-Specification.md` – the source of truth for the agreed product behaviour, screens, user flow, calculations, benchmark rules, saving, sharing and future functionality.
2. `Worth-It-Evaluation-V2-Implementation-Schedule.md` – the ordered implementation phases, dependencies, tasks and completion criteria.
3. `Worth-It-Evaluation-V2-Implementation-Checklist.md` – the progress tracker for implemented and verified features, including future features.

**Treat these documents as the agreed product specification.** Do not redesign the product, remove agreed functionality, or introduce major new features without discussing the reason first. When a technical issue requires a decision that is not covered by the documents, explain the issue and recommend the simplest appropriate solution before proceeding.

If a detail in this prompt differs from the attached Feature Specification, use the Feature Specification as the source of truth unless I explicitly clarify otherwise in the conversation. The Implementation Schedule defines the development order; the Checklist tracks completion.

## 1.2 What we are building

Worth It is a mobile application that helps users evaluate whether a job opportunity is financially and personally attractive.

The current app has separate Quick and Advanced evaluation experiences. **Evaluation V2 will replace these with one unified evaluation experience.** It should preserve useful, working calculation logic and components from the existing implementation wherever possible, but the interaction and navigation must be redesigned to feel like a modern mobile app rather than a web form, survey or job application.

The experience should be quick to start, flexible, visually pleasing and easy to understand. Users should be able to complete the mandatory parts, see a useful result, and choose whether to add more detail.

The central user journey is:

`Homepage → Personalisation → Evaluation Overview → Evaluation sections → Results`

The four sections on the Evaluation Overview are:

- **Financial** – always required.
- **Career** – required only when the selected priority is Career Growth or Balanced.
- **Satisfaction** – required only when the selected priority is Satisfaction or Balanced.
- **Additional Factors** – always optional and never affects the main numerical score.

Career and Satisfaction each require at least two answered criteria when required. For the Balanced priority, both sections are required.

The Detailed Review, benchmark comparison and Save Evaluation experiences are secondary flows accessed from Results. They are not additional mandatory stages in the main evaluation journey.

## 1.3 Existing project context

The project is an existing native mobile app called **Worth It**, built with Expo, React Native, TypeScript and Expo Router. The current project context I have previously shared includes:

- Expo SDK 58 and `expo-router`.
- React Native and TypeScript.
- A `src/` project structure.
- Shared UI components under `src/components/ui/`.
- Shared screen/text components such as `AppScreen` and `AppText`.
- An app-level provider structure including `AppProvider` and evaluation flow providers.
- Theme and language preferences, with translations set up for English, German, Spanish, French and Italian.
- Existing evaluation routes and completed Quick and Advanced evaluation implementations.
- Existing Financial, Career, Satisfaction, Additional Factors, result, sharing and scoring work from the previous Advanced Evaluation.

These details are context from the existing project, **not permission to assume that every path, component, version or implementation is still exactly the same**. Verify the current repository and relevant source files during Phase 0 before deciding what to reuse, move, replace or remove.

Historically, the advanced evaluation has included components/files such as `AdvancedEvaluation`, `AdvancedReviewSection`, `AdvancedResults`, Financial/Career/Satisfaction/Additional Factors sections and shared evaluation result components. Use the actual current code as the authority.

Do not assume Firebase authentication or saving is already complete. Inspect the current state and reuse existing auth/Firebase patterns if they exist.

### Migration strategy: reuse proven logic selectively, rebuild the experience

Use a **hybrid approach**. Do not copy the existing Advanced Evaluation wholesale, and do not rewrite everything without checking what already works.

- Treat the new Evaluation V2 as a new product flow with its own screen structure, navigation experience and data model. The old Quick/Advanced form screens and their navigation should generally be rebuilt rather than adapted merely to preserve the old architecture.
- The most likely candidates for reuse are verified, isolated business rules: financial calculations, Career and Satisfaction scoring, priority weights, Additional Factors direction/mapping rules and verdict thresholds. Inspect their actual implementation and compare each one against the V2 specification before reusing or adapting it.
- Reuse shared app infrastructure and UI components only when they genuinely fit: theme, translations, currency/number formatting, buttons, cards, rating controls, authentication, Firebase utilities and sharing utilities.
- Do not assume that an old provider, schema, result screen, form component or evaluation route is suitable for V2 just because it already exists.
- Prefer extracting or adapting small, pure calculation functions over importing large screen components with dependencies on the old flow.
- Keep the existing Quick and Advanced implementations intact during the audit and initial development. Do not delete, rename or break their routes until the new flow is complete, verified and a migration/removal plan has been agreed.

**Keep the audit selective and incremental.** Do not ask me to upload or paste the entire Advanced Evaluation folder, the whole project, or thousands of lines of code. Start with file/folder listings and a small set of key entry points. Then request only the specific calculation, type, schema or component files needed to answer the current audit question. Inspect large files in focused sections where possible. Ask for more code only when the previous material shows that it is necessary.

## 1.4 Product decisions that are already agreed

The following decisions are settled. Do not reopen them without identifying a concrete technical conflict.

### Personalisation

- Priority options: Money, Career Growth, Satisfaction and Balanced.
- The user selects one evaluation currency.
- The user selects exactly one primary financial benchmark.
- The Personalisation screen is short and only shows the inputs relevant to the selected benchmark.
- The week/month/year selector belongs only in the Financial section. Do not add it to Personalisation or other sections.
- Personalisation should use suitable defaults where safe, but must not silently invent personal financial data.

### Four financial benchmark strategies

The domain model must support all four strategies:

1. **My minimum accepted wage** – one manually entered minimum net hourly amount. There is no separate Custom Benchmark option because it would duplicate this behaviour.
2. **Cover my expenses** – uses the user's personal living expenses, such as rent, groceries, bills and subscriptions, to calculate the required net hourly earnings. If the Expenses module is not yet available or has no configured data, allow the user to enter a total manually. Do not silently use arbitrary default expenses and do not invent a personal budget.
3. **National average** – an indicative national average net hourly earnings benchmark based on a standard full-time worker. Use reliable official or otherwise highly credible net-earnings data. Standardise annual net earnings using 2,080 hours per year (40 hours × 52 weeks), then convert the result into the user's selected currency using the corresponding annual average exchange rate. Never derive net earnings by applying an invented tax estimate to gross earnings. If reliable net data is unavailable for a country/year, do not fabricate a benchmark. Display country, reference year, source and a concise methodology disclaimer. Do not apply cost-of-living or purchasing-power adjustments, or subtract personal/job-related expenses from the national reference.
4. **Reach my savings goal** – support this in the domain model and architecture, but full activation depends on the Goals and Expenses areas being available. The user selects one goal. The required savings contribution is calculated from the remaining target amount and target date/timeframe. For this benchmark, combine the goal's required savings with personal expenses to derive the required net hourly amount. Goals and Expenses remain separate records and concepts; a goal is not an expense.

Only one benchmark is active for the Financial score at a time. Every benchmark resolves to a required net hourly value in the selected evaluation currency. If two benchmark types resolve to the same hourly value, they must produce the same Financial score. The benchmark type explains the user's chosen reference; it must not create a different scoring curve.

For national comparison, use a standard full-time hourly reference. The same hourly benchmark applies to part-time and full-time users; do not create separate 20-hour and 40-hour national benchmark datasets. Currency conversion is for nominal comparison only and must not imply equal purchasing power or living standards.

### Financial section

Only two values are mandatory:

- Total net income for the selected period.
- Total committed hours for the same selected period.

Income is always take-home net income. Gross income and tax calculations are out of scope.

The Financial section contains one Week / Month / Year selector. It applies to both income and total committed hours. Job-related expenses may have their own recurrence/frequency and must be normalised to the selected Financial period.

Use the label **Total time committed** where appropriate. It should account for relevant time connected to accepting and performing the job, including working hours, required unpaid overtime, required work-related activities outside normal hours and commuting time. Explain this briefly without creating another mandatory question.

Only job-related expenses belong in the Financial section (for example commuting, work-related meals, required equipment and other costs caused by the job). Their amounts represent what the user actually pays, including applicable taxes. Personal living expenses do not belong in this section and are used only by the Cover my expenses benchmark.

Missing job-related expenses default to zero. Do not invent personal expenses. Custom income/expense values are added through an Add action rather than showing empty fields. Avoid double-counting amounts already included in total income or another entry. Non-cash benefits normally belong in Additional Factors unless a reliable monetary calculation is explicitly defined.

The Financial section should show a live preview of effective net hourly earnings and a concise comparison with the selected benchmark. Do not show the full overall score while the user is still editing Financial.

Calculation concept:

`Effective net hourly earnings = (total net income - job-related expenses) / total committed hours`

All values must be normalised to the same period and currency before calculation. Total committed hours must be greater than zero.

### Career section

Use predefined criteria only in V2; no user-created custom Career ratings in the initial release. The agreed concepts are:

- Skill development.
- Networking opportunities.
- Curriculum relevance.
- Academic credits and recognised/professional training.

Use appropriate interactions for each question. Academic credits/training are not star ratings; represent these with selectable options/cards. Career must have at least two answered criteria when it is required by the selected priority.

### Satisfaction section

Use predefined criteria only in V2; no user-created custom Satisfaction ratings in the initial release. The agreed criteria are:

- Colleagues.
- Management.
- Work-life balance.
- Stress.

Use modern interactive five-point rating controls with short, understandable descriptions. Stress is reverse-scored: higher stress must make the Satisfaction contribution less favourable. Satisfaction must have at least two answered criteria when required by the selected priority.

### Additional Factors

- Optional for every priority.
- Contains predefined benefits and drawbacks, plus custom factors.
- Some predefined factors have a positive or negative default direction.
- Where a factor depends on personal circumstances, allow the user to choose whether it is positive or negative.
- Custom factors have a name/description and positive or negative direction.
- Additional Factors are shown separately in Results and **never affect the main numerical score**.

### Scoring and verdicts

- Financial, Career and Satisfaction contribute to the main 0–100 score.
- The selected priority determines the relative weights.
- Reuse the existing Advanced Evaluation weighting and scoring rules wherever they fit. Retrieve actual weights and formulas from the current code; do not invent replacement weights.
- Missing optional sections are excluded, not treated as zero. Renormalise the weights of the included sections.
- Required sections must meet their completion rules before Results can be opened.
- A completed optional Career or Satisfaction section may contribute to the score if it meets the minimum-answer rule.
- Additional Factors remain outside the main score.

Use these five result levels:

| Score | Verdict | Visual direction |
|---:|---|---|
| 0–19 | Very poor | Red, thumbs down / warning |
| 20–39 | Poor | Orange, thumbs down |
| 40–59 | Fair | Yellow, neutral / minus-circle |
| 60–79 | Good | Green, thumbs up |
| 80–100 | Excellent | Purple, crown / sparkles |

The overall result card changes its complete visual treatment according to the verdict, not just the score number. It should show only the numerical score, verdict and selected priority. Use coordinated, restrained colours, matching iconography, light/dark theme support and accessible contrast. Translate verdict labels naturally in supported languages.

### Results

The Results screen contains:

1. The main dynamic score card.
2. Financial recap: Financial score and effective net hourly earnings.
3. Career score only, or Not evaluated if skipped.
4. Satisfaction score only, or Not evaluated if skipped.
5. Positive and negative Additional Factors recap.
6. Actions: Edit evaluation, Save evaluation (registered users only), Share result and Return to homepage.

Do not show a zero score for an unevaluated optional section. Make completeness/coverage clear so users understand which dimensions contributed to the result.

### Benchmark comparison after Results

The user can change the active financial benchmark after seeing Results. The flow must be:

1. Choose another benchmark/reference.
2. Preview the recalculated Financial and overall scores.
3. Explicitly Apply or discard the change.

Do not silently overwrite the original result. Preserve the benchmark snapshot and calculation context. Editing the benchmark should not alter Career or Satisfaction scores. The user should be able to reach benchmark editing quickly from Results.

### Detailed Review

The Detailed Review is optional and deliberately out of the main flow. It contains the answers, relevant financial values, benchmark methodology, section calculations and other detail for users who want to inspect how the result was produced. Results must remain understandable without opening it.

### Access, local drafts and saving

- Every user, registered or unregistered, can complete an evaluation and see Results.
- Authentication is not required to start or complete an evaluation.
- Unregistered users cannot save evaluations to Firebase.
- Registered users save only after explicitly pressing Save; do not auto-save evaluations to Firebase.
- Preserve the active evaluation locally while the user moves between sections and while they sign in/register to save.
- Do not lose an evaluation when authentication is opened. Do not require an unregistered user to enter save metadata.
- Registered users can optionally add metadata on a separate Save Evaluation screen: job title/role, company/employer, location, employment type and personal notes. All metadata is optional. Do not ask for this during the evaluation itself.
- A saved record should preserve the original inputs, calculated result, benchmark snapshot, relevant weights and calculation/schema versions so historical results remain explainable.

### Sharing

- All users can share Results, including unregistered users.
- Default quick share content includes the score, verdict, priority and section summaries.
- Job title may be offered as an optional inclusion if available.
- Effective hourly earnings should be controlled by an optional include/exclude choice.
- Do not share personal minimum wage, personal expenses, savings goals, detailed inputs, notes, company or location automatically. Sensitive details must only be included if the user explicitly chooses them.
- Use a separate share data object, not the full Firebase evaluation record.

### Future financial objective analysis

Prepare the data architecture for future analysis, but do not let it block the initial Evaluation V2 release.

Future insights should answer:

- Can this job cover my personal expenses?
- Can this job help me reach a selected savings goal?
- What net hourly earnings would I need to cover expenses and/or reach that goal by its target date?
- How long might the goal take to reach at the job's estimated available savings rate?

The goal remains separate from expenses. Goal projections require appropriate expense and goal data, should preserve snapshots, and must explain assumptions such as stable earnings/expenses and the amount actually available to save. These future projections do not automatically change the main evaluation score.

## 1.5 How I want us to work together

These instructions are important. Please follow them throughout the project.

### Work step by step

- Follow the Implementation Schedule in order, starting with **Phase 0 – Audit the existing Worth It project**.
- Do not jump ahead or implement several large phases together.
- Complete one manageable task or sub-step at a time.
- Explain what we are doing, why it is needed and which existing files/components are involved before making changes.
- After each meaningful task, tell me what changed and what I should verify.
- Do not move to the next task until I have confirmed the current one works, unless I explicitly ask you to continue through a batch of small, closely related changes.

### Inspect before changing code

- Never assume the current file contents or project structure from memory.
- Ask me to provide the current relevant files, or use files I have attached, before editing them.
- **Request files incrementally.** Start with a project tree or directory listing and the smallest useful set of entry-point files. Do not request the entire repository or thousands of lines of existing code.
- Before asking for a source file, explain what you need to verify in it. Prefer a few directly relevant files at a time, and request a focused excerpt when a large file contains only one relevant calculation or component.
- Do not invent file paths, component APIs, existing hooks, types, providers or route names.
- Do not replace a whole file when a small, safe change is sufficient.
- Preserve working functionality and existing conventions.
- Do not remove the old Quick or Advanced evaluation implementation until we have identified dependencies and explicitly agreed on a safe replacement/removal plan.
- Avoid unrelated refactors.

### Keep the implementation understandable

I am comfortable with React, TypeScript and app development, but I want to understand the React Native/Expo patterns rather than blindly copy unfamiliar abstractions.

- Prefer straightforward, modern React Native patterns.
- Use reusable components and constants where they genuinely help.
- Keep business logic and calculations outside UI components where appropriate.
- Prefer simple, well-named types and functions over unnecessary abstraction layers.
- Avoid adding dependencies unless they provide clear value and we agree on them.
- Do not introduce Framer Motion or another animation library just for visual effects. Prefer existing native capabilities and existing project tools.
- Follow the styling, theme, icon and navigation systems already used by the app. Do not introduce a second design system.
- Keep the interface modern, simple, mobile-first and visually consistent with Worth It.

### Tests and validation

This is my first project where I have used tests extensively, and I do not want the test setup to become more complicated than the feature.

- Add focused tests for important pure calculations and business rules.
- Keep tests readable and explain what they verify in plain language.
- Avoid huge, over-engineered test files or elaborate test abstractions.
- Do not spend excessive time testing trivial presentation details.
- Use the existing test setup and scripts; inspect them first.
- After relevant changes, run the appropriate existing checks, especially `npx tsc --noEmit`, and relevant focused tests.
- Be honest about checks that could not be run.

### Code handoff style

When code changes are needed:

- State the exact file path.
- If editing an existing file, work from its latest contents.
- Provide complete, usable code for the file or a clearly identified minimal patch, whichever is safer and easier to apply.
- Explain any new type, helper, component or dependency briefly.
- Do not silently omit imports, types or required integration steps.
- Keep naming consistent with the existing project.
- If an issue appears, solve that issue before adding unrelated changes.

### Scope control

- The initial release is the agreed Evaluation V2 scope in the Feature Specification.
- Expenses and Goals modules and the fully activated savings-goal benchmark are future dependencies unless the existing app already has the required functionality.
- The fourth benchmark must be represented in the architecture now, but do not build incomplete Goals/Expenses pages as part of this feature.
- The future financial objective insights are explicitly deferred.
- Do not add custom Career or Satisfaction ratings in V2.
- Do not make Additional Factors influence the main score.
- Do not require authentication to evaluate or share.

## 1.6 First task: Phase 0 audit

**Do not start by writing evaluation components.** Begin by completing Phase 0 of the Implementation Schedule.

First:

1. Confirm that you have read all three attached documents.
2. Summarise the agreed architecture and explain how you will use the three documents during development.
3. Start with a **small inventory**, not a bulk code upload. Ask me for the current project tree (or relevant directory listings) and the minimum entry-point information needed to understand the app, such as the package manifest, Expo Router evaluation route listing and provider locations. Do not ask me to paste the entire project or every file in the Advanced Evaluation folder.
4. Use that inventory to identify the likely source files for the existing calculations, types/schemas, validation, state, shared UI and Firebase/authentication. Then request only the files needed to inspect each area. Prioritise isolated calculation modules and their types over screen components. Request old UI files only when assessing a specific reusable component or dependency. Inspect tests selectively to confirm existing behaviour; do not load large test suites without a clear reason.
5. Audit the existing code in manageable passes:
   - Project structure, routes and providers.
   - Existing calculation functions and their directly related types/constants.
   - Validation rules and relevant focused tests.
   - Shared UI/theme/i18n utilities that could support the new experience.
   - Firebase/authentication and sharing patterns, if present.
6. For each candidate, classify it as **Reuse**, **Adapt** or **Rebuild**, with a brief reason:
   - Expect that some pure business logic may be reusable after verification.
   - Expect that old Quick/Advanced screens, form navigation and flow-specific state may need to be rebuilt for the unified experience.
   - Do not assume either outcome before inspecting the relevant code.
7. Produce the Phase 0 deliverable: a concise technical map showing the actual file paths, the Reuse/Adapt/Rebuild decision, dependencies and any technical questions that must be resolved. Identify the smallest set of logic worth carrying forward. Do not produce a large code dump or start moving files during the audit.
8. Compare the existing Advanced Evaluation formulas, weights, validation and result thresholds against the agreed V2 specification. Record the actual values and any differences. Do not guess missing formulas or weights. If a calculation is spread across multiple files, follow only the dependencies needed to understand that calculation.
9. Recommend a safe migration strategy from Quick + Advanced to the one unified Evaluation V2, including how to avoid breaking unrelated app routes and features. Keep the existing implementations intact until the new flow is verified and removal is explicitly agreed.

After the audit, explain the proposed Phase 1 tasks and wait for my agreement before implementing Phase 1. Do not make code changes during the initial audit unless I explicitly ask you to.

## 1.7 Definition of success

The project is successful when the complete initial Evaluation V2 release meets the Feature Specification and acceptance criteria, follows the Implementation Schedule, and is verified through the Checklist.

The feature should feel like a modern mobile experience: quick, interactive, optional where appropriate, visually polished and understandable. The code should reuse good existing work, remain maintainable, and be simple enough for me to understand and continue developing.

Please begin with Phase 0 – Audit the existing Worth It project.

---

# 2. Companion project documents

Keep these three documents together in the project and attach them to the new chat:

```text
docs/
└── evaluation/
    ├── Worth-It-Evaluation-V2-Feature-Specification.md
    ├── Worth-It-Evaluation-V2-Implementation-Schedule.md
    ├── Worth-It-Evaluation-V2-Implementation-Checklist.md
    └── Worth-It-Evaluation-V2-New-Chat-Starting-Prompt.md
```

The starting prompt is not a replacement for the three references. It tells the new chat how to use them and how to work with you.

---

# 3. Recommended use in the new chat

1. Create a new ChatGPT conversation dedicated to Evaluation V2 implementation.
2. Attach the Feature Specification, Implementation Schedule and Implementation Checklist.
3. Paste Section 1 of this document as the opening message.
4. Provide project files gradually when requested for Phase 0. Do not upload the entire project unless necessary.
5. Once the audit is complete and the migration plan is agreed, proceed through the schedule one phase at a time.
6. Keep the Checklist updated only when a feature has been implemented and verified.

**Important:** The initial objective of the new chat is to audit the current codebase and agree on a safe implementation plan. It should not immediately generate a large amount of code.

---

**End of starting prompt.**
