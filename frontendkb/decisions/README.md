# Architecture Decision Records (ADRs)

## When to create a decision record

Create a decision record whenever an important architectural, technological, or structural decision is made that affects the frontend application. Examples include:

- Introducing a new state management library or modifying the existing store pattern.
- Adopting a new routing convention, navigation pattern, or auth guard structure.
- Adding major dependencies or changing build tool configuration.
- Modifying the API client layer, authentication flow, or token storage strategy.
- Changing the design system architecture, styling framework, or token conventions.
- Establishing new data fetching, caching, or synchronization patterns.

Do not create decision records for routine bug fixes or small UI component additions that follow established patterns.

## Required sections

Every decision record in this directory must contain the following sections from Section 6 of the Frontend Engineering standards:

1. **Context/problem:** What situation, requirement, or limitation prompted this decision?
2. **Decision:** What specific approach or solution was chosen?
3. **Alternatives considered:** What other options were evaluated, and why were they rejected?
4. **Consequences/trade-offs:** What are the benefits, drawbacks, risks, and follow-up work resulting from this decision?
5. **Date:** When was the decision approved and adopted (`YYYY-MM-DD`).

## Naming convention

File names must follow the format:

```text
NNNN-short-title.md
```

Where `NNNN` is a 4-digit sequential number starting at `0001` (e.g. `0001-zustand-state-management.md`, `0002-pure-css-styling.md`).

------------------------------------------------------------------------

## ADR Reusable Template

Copy this template when creating a new record:

```markdown
# [NNNN] [Short Title of Decision]

- **Status:** [Proposed | Accepted | Superseded | Deprecated]
- **Date:** YYYY-MM-DD
- **Author(s):** [Name / Role]

## Context/problem
[Describe the context, technical problem, or business requirement that necessitated a decision. Explain why the existing architecture or pattern was insufficient.]

## Decision
[Clearly state the decision that was made and the technical approach that will be implemented.]

## Alternatives considered
- **Alternative 1:** [Description and reason for rejection]
- **Alternative 2:** [Description and reason for rejection]

## Consequences/trade-offs
### Positive consequences
- [Benefit 1]
- [Benefit 2]

### Negative consequences / risks
- [Trade-off or limitation 1]
- [Follow-up action or risk mitigation]

## Related documentation
- Link to relevant sections in `ARCHITECTURE.md`, `KNOWLEDGE_BASE.md`, or `DESIGN_SYSTEM.md`.
```
