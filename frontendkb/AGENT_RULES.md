# Frontend Agent Rules & Engineering Standards

> **Purpose:** This document defines the mandatory frontend engineering,
> UI/UX design, code quality, and documentation rules for this project.
> Every developer and AI coding agent must read and follow it before
> creating or modifying frontend code.

**Applies to:** All files inside `frontend/`  
**Primary rule:** Inspect the existing project before making changes.
Preserve its architecture and conventions unless a change is explicitly
approved.

------------------------------------------------------------------------

## 2.1 Mandatory workflow before coding

Before every task, the AI coding agent must:

1.  Read `frontendkb/AGENT_RULES.md`.
2.  Read `frontendkb/KNOWLEDGE_BASE.md`.
3.  Read `frontendkb/DESIGN_SYSTEM.md`.
4.  Read `frontendkb/ARCHITECTURE.md` when the task affects structure,
    routing, state, APIs, or shared components.
5.  Inspect the relevant source files and their imports before editing.
6.  Identify the existing framework, libraries, naming conventions, and
    styling approach from the actual project files.
7.  Understand the current user flow and existing behavior related to
    the requested change.
8.  Make the smallest complete change that solves the task.

**Never assume** a package, component, route, API, design token, or
feature exists. Verify it in the repository first.

## 2.2 Preserve existing functionality

-   Do not rewrite working code unnecessarily.
-   Do not remove existing features, routes, fields, validations, or
    interactions unless explicitly requested.
-   Do not replace the project's framework, build tool, router, state
    manager, or styling system without approval.
-   Do not introduce duplicate components or duplicate dependencies when
    an existing solution can be reused.
-   Avoid broad refactors during a focused bug fix.
-   Preserve existing API contracts and backend integration.
-   Do not use mock data as a replacement for real API data unless the
    task explicitly requests a prototype.
-   If an API is unavailable, show a clear loading, empty, or error
    state; do not silently pretend the operation succeeded.
-   Never claim a feature works unless it has been verified.

## 2.3 Understand before editing

For each task, establish:

-   Which page, component, route, or shared module is involved?
-   What is the current behavior?
-   What behavior is expected?
-   Which other components or flows depend on it?
-   Is the issue frontend-only, backend-related, or an integration
    issue?
-   What could regress if this file changes?

If the task is ambiguous and a wrong assumption could cause significant
rework, ask one focused question before implementation.

## 2.4 Component engineering

-   Build reusable components when the same UI or behavior is used more
    than once.
-   Keep components focused on one clear responsibility.
-   Separate page composition, reusable UI, business logic, and API
    communication where appropriate.
-   Keep components readable; split large components when doing so
    improves maintainability.
-   Use clear, consistent names that describe purpose.
-   Keep props explicit and avoid unnecessary prop drilling; use the
    project's established state/context pattern where appropriate.
-   Avoid deeply nested conditional rendering when a clearer structure
    is possible.
-   Do not create abstractions for one-off elements without a real reuse
    or clarity benefit.

Suggested organization (adapt to the existing project):

``` text
src/
├── assets/
├── components/
│   ├── common/
│   └── layout/
├── pages/
├── hooks/
├── services/
├── utils/
├── styles/
├── routes/
└── ... existing files
```

This is a guideline, not a requirement to reorganize an established
codebase.

## 2.5 Code quality

-   Follow the language and framework conventions already used by the
    project.
-   Prefer readable, maintainable code over clever or overly compact
    code.
-   Use descriptive variable, function, component, and file names.
-   Avoid duplicated logic; extract shared logic when it improves
    clarity.
-   Avoid giant files and giant components.
-   Remove unused imports, dead code, debug logs, and temporary test
    content before completion.
-   Do not leave `TODO`, placeholder handlers, fake buttons, or
    incomplete implementations unless clearly documented and approved.
-   Avoid `any` or disabling type checks when the project uses
    TypeScript; use accurate types.
-   Handle errors explicitly.
-   Do not suppress lint, compiler, or runtime errors to hide a problem.
-   Keep secrets, private keys, and credentials out of frontend source
    code and repository commits.
-   Do not expose sensitive backend configuration in client-side code.

## 2.6 State, forms, and data

-   Follow the project's existing state-management strategy.
-   Keep state as local as possible; use shared/global state only when
    multiple parts of the application genuinely need it.
-   Avoid storing values that can be derived from existing state.
-   Prevent unnecessary re-renders and repeated API requests.
-   Show loading, success, empty, and error states where relevant.
-   Validate user input on the client for usability, while respecting
    backend validation as authoritative.
-   Disable or protect submit actions while a request is in progress to
    prevent accidental duplicate submissions.
-   Provide useful, understandable validation and error messages.
-   Do not clear user input unexpectedly after a failed request.
-   Keep date, time, currency, and timezone handling consistent with the
    product requirements.

## 2.7 Accessibility

-   Use semantic HTML elements.
-   Use buttons for actions and links for navigation.
-   Every form control must have an accessible label.
-   Provide keyboard access for interactive elements.
-   Maintain visible focus states.
-   Use meaningful alternative text for informative images; use empty
    alt text for decorative images.
-   Do not communicate status using color alone.
-   Maintain sufficient text/background contrast.
-   Support reduced-motion preferences when using significant animation.

## 2.8 Responsive behavior

-   Build and verify layouts for mobile, tablet, laptop, and wide
    desktop.
-   Avoid fixed widths that cause overflow on smaller screens.
-   Use flexible layouts, sensible max-widths, and responsive spacing.
-   Check navigation, forms, tables, cards, dialogs, and long text on
    small screens.
-   Do not hide important actions or content on mobile without a product
    requirement.
-   Prevent horizontal scrolling unless the specific content genuinely
    requires it.

## 2.9 Performance

-   Avoid unnecessary dependencies and oversized assets.
-   Use appropriately sized and compressed images.
-   Lazy-load non-critical images and heavy content when appropriate.
-   Avoid unnecessary effects, repeated calculations, and duplicate
    network requests.
-   Use pagination, virtualization, or incremental loading for genuinely
    large datasets when needed.
-   Keep animations smooth and avoid animating expensive layout
    properties unnecessarily.
-   Measure before applying complex performance optimizations.

## 2.10 Security

-   Treat user input and API responses as untrusted.
-   Do not render untrusted HTML without a safe sanitization strategy.
-   Do not put secrets or privileged API keys in frontend environment
    variables exposed to the browser.
-   Avoid logging personal or sensitive user data.
-   Follow the project's authentication and authorization flow; never
    rely on frontend-only checks for security.
-   Do not weaken security settings to make a UI feature work.

## 2.11 Testing and verification

After implementation:

1.  Run the project's available lint and type-check commands.
2.  Run relevant tests.
3.  Run the production build when practical.
4.  Open the affected page or flow and verify the actual behavior.
5.  Check browser console and network errors where applicable.
6.  Verify responsive layouts for the affected screen.
7.  Check that nearby existing features still work.

Use the scripts that actually exist in `package.json`. Do not invent
command names.

If a check cannot be run, state exactly which check was not run and why.
Never report a failed or unexecuted check as passed.

## 2.12 AI coding agent response format

At the end of every coding task, report:

-   **Implemented:** What changed.
-   **Files changed:** Exact file paths.
-   **Behavior:** What the user can now do or what bug is fixed.
-   **Verification:** Commands and checks actually completed, with
    results.
-   **Knowledge base:** Which documentation files were updated.
-   **Limitations:** Any remaining issue, assumption, or unverified
    behavior.

------------------------------------------------------------------------

# 7. Change-management workflow

Follow this process for every frontend task:

``` text
Understand request
      |
      v
Read frontendkb documentation
      |
      v
Inspect existing implementation
      |
      v
Identify dependencies and risks
      |
      v
Plan the smallest complete change
      |
      v
Implement using existing conventions
      |
      v
Run checks and verify UI behavior
      |
      v
Update relevant knowledge-base files
      |
      v
Add changelog entry
      |
      v
Report files, behavior, and verification
```

## Documentation update decision table

| Change made | Required documentation |
|---|---|
| New page or route | `KNOWLEDGE_BASE.md`, `ARCHITECTURE.md`, `CHANGELOG.md` |
| New shared component | `KNOWLEDGE_BASE.md`, `CHANGELOG.md` |
| API integration change | `KNOWLEDGE_BASE.md`, `ARCHITECTURE.md`, `CHANGELOG.md` |
| State-management change | `KNOWLEDGE_BASE.md`, `ARCHITECTURE.md`, `CHANGELOG.md` |
| Design token or global style change | `DESIGN_SYSTEM.md`, `KNOWLEDGE_BASE.md`, `CHANGELOG.md` |
| Responsive or interaction pattern change | `DESIGN_SYSTEM.md`, `CHANGELOG.md` |
| Bug fix with no architecture impact | `CHANGELOG.md`; update knowledge base if its facts changed |
| Dependency or build configuration change | `KNOWLEDGE_BASE.md`, `ARCHITECTURE.md` if relevant, `CHANGELOG.md` |

Do not update documents that are genuinely unaffected.

------------------------------------------------------------------------

# 8. Definition of done

A frontend task is complete only when all applicable points are
satisfied:

-   [ ] The requested behavior is implemented.
-   [ ] Existing functionality has been preserved.
-   [ ] Code follows the project's current conventions.
-   [ ] Components are reusable where reuse is justified.
-   [ ] Loading, empty, error, and success states are handled where
    relevant.
-   [ ] Responsive behavior has been checked.
-   [ ] Accessibility basics have been checked.
-   [ ] No new console errors or avoidable warnings remain.
-   [ ] Relevant lint, type-check, tests, and build checks have been run
    where available.
-   [ ] `KNOWLEDGE_BASE.md` is accurate.
-   [ ] `DESIGN_SYSTEM.md` is updated if design rules or tokens changed.
-   [ ] `ARCHITECTURE.md` is updated if architecture changed.
-   [ ] `CHANGELOG.md` contains a meaningful entry.
-   [ ] The final report accurately describes what was and was not
    verified.

------------------------------------------------------------------------

# 9. Non-negotiable rules for AI coding agents

1.  Read the frontend knowledge-base documents before every task.
2.  Inspect existing code before editing.
3.  Do not guess project structure, dependencies, APIs, or behavior.
4.  Do not replace working code with a new implementation without a
    clear reason.
5.  Do not break existing pages or user flows to satisfy a visual
    change.
6.  Do not create fake functionality, fake API success, or decorative
    controls that appear functional.
7.  Do not add dependencies without checking whether existing tools can
    solve the problem.
8.  Do not introduce inconsistent styling or one-off design values when
    shared tokens exist.
9.  Do not leave the UI without relevant loading, empty, error, and
    success states.
10. Update the knowledge base and changelog when the implementation
    changes.
11. Run available checks and report their real results.
12. If a requested change conflicts with these rules, explain the
    conflict and ask for approval before making a risky architectural or
    product decision.

**Final instruction:** Treat `frontendkb/AGENT_RULES.md`,
`frontendkb/KNOWLEDGE_BASE.md`, and `frontendkb/DESIGN_SYSTEM.md` as
mandatory project guidance. These documents must evolve with the
codebase. Never allow documentation to describe behavior that the code
no longer implements.
