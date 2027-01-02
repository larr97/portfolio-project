# Repository Agent Instructions

## 1. Project overview and repository structure

This repository contains a personal software engineering portfolio. The Angular application is in `src/portfolio-web/`.

- `documents/` contains requirements, system and object design documents, UML diagrams, and generated Compodoc output.
- `journal/` contains weekly development notes.
- `notes/` contains supporting conventions and reference material.
- `src/portfolio-web/src/app/core/` contains application-wide models, services, and guards.
- `src/portfolio-web/src/app/pages/` contains routed page features.
- `src/portfolio-web/src/app/shared/` contains reusable UI components and layout.
- `src/portfolio-web/public/` contains static resources, including English and Spanish translations and resume files.

- Follow any nested `AGENTS.md` instructions that apply to the files being changed.
- Add subsystem-specific agent instructions only when they are needed.
- Consult the current source tree when documentation and implementation differ.

## 2. Architecture and subsystem responsibilities

Preserve the existing standalone Angular component architecture and the `core/`, `pages/`, and `shared/` organization:

- Keep application-wide services and logic in `core/`.
- Keep routed features in `pages/`.
- Keep reusable UI components and layout in `shared/`.
- Use `src/portfolio-web/src/app/app.routes.ts` for application routes.
- Keep component TypeScript, HTML templates, and SCSS styles together.
- Maintain meaningful correspondence between Figma layers and semantic HTML.
- Preserve the adopted external Material 3 Design Kit and linked instances. Apply project-specific customization through supported instance properties, overrides, project variables or project-owned composition; do not alter upstream masters, detach instances, or create replacements without separate explicit approval of the scope and migration. Follow the figma-design-structure skill to investigate read-only library constraints. Record unresolved design gaps without claiming parity.
- Parents own external layout, placement, surrounding spacing, and contextual styling; reusable components own their internal structure, necessary styles, and behavior.
- Preserve Angular Material components and native interaction behavior. Keep Material defaults unless an intentional, approved design decision requires otherwise; apply contextual exceptions through supported semantic tokens and scoped theming. The neutral Sidenav Language Switcher foreground remains an approved example; see Section 4 for the shared Header and Sidenav On Surface interaction-color convention. Use Bootstrap for responsive page structure and component SCSS for custom layout and styling.

- Use `documents/SDD.md` and `documents/ODD.md` for intended system and object design. Distinguish those intended designs from the current implementation.
- Report conflicts among requirements, design documents, and source or configuration; do not choose which is authoritative by assumption.

## 3. Angular and TypeScript coding conventions

- Use the `frontend-implementation` skill to create frontend components and pages following established project conventions.
- Use the `figma-design-structure` skill for Figma organization, design handoff, and bidirectional structural correspondence between Figma and code.
- Use the `frontend-design-review` skill to review existing components and verify design and implementation consistency.
- Use the official `angular-developer` skill for Angular development guidance.
- Preserve the strict TypeScript and Angular template checks configured in `src/portfolio-web/tsconfig.json`.
- Follow the existing standalone component approach and component file grouping: `.ts`, `.html`, and `.scss`.
- Use kebab-case file and directory names, PascalCase class names, and camelCase methods and properties.
- Use action-oriented method names, especially for event handlers.
- Follow `src/portfolio-web/.editorconfig`: two-space indentation and single quotes in TypeScript.
- Use SCSS for component styles, as configured in `src/portfolio-web/angular.json`.
- Follow established HTML and SCSS conventions from reviewed components. Do not introduce a different architecture, framework, or styling convention without approval.

## 4. Internationalization, theming, responsiveness, and SSR compatibility

- Preserve English and Spanish support. When changing user-facing text, keep `src/portfolio-web/public/i18n/en.json` and `src/portfolio-web/public/i18n/es.json` aligned.
- Follow the existing language and theme services and their current preference persistence behavior.
- Preserve responsive layouts and existing accessibility behavior.
- Verify the Header Sidenav as a modal: viewport-wide backdrop, blocked background interaction and scroll, scrollable drawer content, restored document scrolling and scroll position on dismissal, nested Escape and focus restoration to a visible control across the 992px breakpoint. Check browser compatibility against the configured targets and report any untested fallback.
- Preserve Angular Material's default semantic roles, interaction opacities, ripple effects, focus indicators, and accessibility behavior unless an explicitly approved design decision requires customization.
- Centralize approved contextual styling at the responsible parent using supported, scoped Material tokens. The Header and Sidenav's neutral On Surface interaction colors are an approved project convention.
- When reviewing or changing contextual interaction styling, verify all affected controls across resting, hover, keyboard-focus, pressed, ripple, disabled, and menu-open states in all four implemented themes.
- Verify actual Figma variable bindings and resolved values against implementation. Distinguish source-level verification from live visual verification.
- Keep browser-only APIs, including `localStorage`, safe for server-side rendering. Check browser availability before using them.
- Report differences between documented rendering or hosting intent and the configured build-time prerendering and static production output. Do not change rendering or deployment architecture without approval.

## 5. Requirements and design documentation

Treat these sources as distinct:

- `documents/RAD.md` describes intended requirements.
- `documents/SDD.md` describes intended system design.
- `documents/ODD.md` describes intended object and interface design.
- Source code and configuration show the current implementation.
- `journal/` and `notes/` provide development history and supporting references.
- The existing [Figma design](https://www.figma.com/design/BckiGF230fNRprznGKNyZi/Website) is the approved visual reference.

Before changing behavior or design:

- Review relevant sources.
- Coordinate approved Figma and Angular changes in the same Codex session when both capabilities are available.
- Obtain explicit approval before changing design intent, shared Figma masters, or affected screen layouts.
- When they conflict, report the conflict and identify the affected sources.
- Do not silently revise requirements or design documents to match implementation, or implementation to match documentation.

### Figma version history and change traceability

- Follow the `figma-design-structure` and `frontend-design-review` skills for approved Figma edits. Establish a recoverable baseline using an existing verified named version or a distinctly named before-change checkpoint when supported. Read-only reviews must not modify designs or create version-history entries.
- Compare the actual approved design changes against the baseline. Report affected Figma node links and IDs, changed layers and properties, before-and-after values, variable bindings and modes, affected instances, verification evidence, and any unexpected differences or limitations.
- After verifying each approved logical design change, save and verify a descriptive named Figma version with its scope, rationale, and related code task or confirmed Git commit when available. Return the version name, date, and ID or link when available. Do not treat autosaves as verified named versions. If native version-history access is unavailable, report the limitation, provide the actual change record, and identify any manual checkpoint needed.
- Do not create branches or duplicate designs, restore previous versions, publish shared libraries, or change design access permissions without separate explicit approval.

## 6. UML modeling conventions

UML-style artifacts are in `documents/`, including use-case, class, object-association, sequence, subsystem, and deployment diagrams. The authoritative editable diagrams are maintained in the [original diagrams.net (draw.io) document](https://app.diagrams.net/#G1WvuoaUgIKA50uNPVARLhBu66fc8EOrmc#%7B%22pageId%22%3A%22KX6mP_PGkODtIekbOds6%22%7D). Repository SVG diagrams, including `documents/ClassDiagram.svg` and `documents/ObjectAssociationsDiagram.svg` with their embedded editable multi-page models, are synchronized exports, not independent authoring sources.

- Use the `bruegge-dutoit-uml` skill whenever creating, reviewing, or revising UML artifacts.
- Keep conceptual analysis models focused on domain concepts and analysis relationships.
- Keep implementation-oriented models aligned with the source.
- Preserve existing diagram formats and editable sources.
- Apply approved UML changes to the authoritative draw.io document first. If the original cannot be edited through authorized access, provide the exact change proposal for the owner and request a fresh export. Do not independently edit the repository diagram to bypass unavailable source access.
- Compare the approved original export with the repository baseline, including every embedded page, cell ID, relationship, geometry and rendered content. Obtain approval for the exact selective synchronization; preserve unrelated model data, verify text fit and overlap, and report editor or rendering limitations.
- When the owner supplies updated native draw.io SVG exports, preserve their approved layout and visible page. Compare the entire embedded model with Git and compare shared pages across related exports; synchronize affected exports from the same approved source revision. Preserve all unaffected pages, identities and editable data. Prefer copying native exports unchanged when their full scope is approved.
- Identify the actual supplied export by its SHA-256 when useful. A different hash identifies different bytes, not necessarily different model semantics. Review and obtain approval for unexpected content or geometry differences; an explicitly approved fresh owner export supersedes an earlier checksum. Report XML/model, visual rendering and editor-opening checks separately.
- Obtain approval before introducing a new modeling tool or migrating existing diagrams.

## 7. Source code documentation and Compodoc

- Use the `jsdoc` skill for creating, reviewing, and maintaining source code documentation.
- Document relevant classes, methods, and interfaces with JSDoc-style TypeScript comments, following the existing source and `documents/ODD.md`.
- Compodoc output is generated from source comments. Do not manually edit files under `documents/compodoc/`.
- From `src/portfolio-web/`, run `npm run compodoc` only after separate explicit approval of generation. A source or JSDoc change, verification request, or assessment that regeneration is needed does not authorize running it. This command writes to `../../documents/compodoc/`. Report the expected and actual generated diff, including unrelated output and generator-created whitespace; do not hand-edit generated files.

## 8. Development, build, and testing commands

Run npm commands from `src/portfolio-web/`:

- `npm start` — start the Angular development server.
- `npm run build` — build the application.
- `npm run watch` — build in development mode and watch for changes.
- `npm test -- --watch=false` — run the configured unit tests once and exit.
- `npm run compodoc` — generate Compodoc output in `../../documents/compodoc/`.

Choose verification based on the change:

- For an isolated source change, run the relevant targeted unit tests and a build. For example:
  - `npm test -- --watch=false --include=src/app/core/language/language.service.spec.ts`
  - `npm run build`
- For broader application changes or changes affecting multiple test suites, run the full unit test suite and a build:
  - `npm test -- --watch=false`
  - `npm run build`
- For documentation-only changes, run applicable documentation checks, such as checking affected links, paths, and diagrams. Regenerate Compodoc only when needed and separately approved as specified in Section 7.

- Keep App and Language Switcher tests independent of browser storage and randomized execution order: establish explicit language preconditions, save and restore the specific persisted `lang` preference changed by each test, and preserve existing assertions and IDs. For test-isolation corrections run affected suites independently and the full suite with multiple recorded seeds; preserve the build requirement.

- Record commands, environment, test counts, build status, warnings, and clean process exit. A passing count in watch mode is not a verified one-shot completion. Reuse prior verification only when relevant source, tests, configuration and dependency inputs are unchanged; label it as prior evidence. Distinguish infrastructure failures (such as an exit 134 with no compilation or assertion diagnostic) from confirmed application failures; use an approved alternative environment when appropriate, not weakened tests or unapproved dependency changes.
- For visual and behavioral checks, use the configured Playwright MCP isolated browser when available; start and stop only development servers owned by the session. Record actual viewport, browser, theme, language, interaction and measured or screenshot evidence. Unit tests and source inspection are not live browser verification. Report untested browser targets, states, and unavailable tools without claiming parity.

- The project README mentions `ng e2e`, but no E2E framework or package script is configured. Do not treat E2E testing as available unless the repository is deliberately updated.

## 9. Git and version control conventions

- Use the `git-commit` skill whenever preparing, reviewing, validating, or creating Git commits or version tags.
- Obtain explicit approval before staging changes, creating commits, or creating tags. Obtain separate approval before pushing commits or tags.
- Use annotated document-version tags following `rad-v<version>`, `sdd-v<version>`, and `odd-v<version>`. Create approved version tags after committing the corresponding documents and before updating their approved baselines.
- Do not run destructive Git commands, modify Git history, or overwrite existing tags.
- Do not introduce or modify Git hooks, commit linting, or CI validation without explicit approval.

## 10. Agent workflow, restrictions, and approval requirements

- Inspect relevant source, configuration, requirements, and design documentation before making changes.
- Preserve existing files and component file associations, including when files become empty. Do not delete, move, or rename files without explicit approval.
- Preserve the existing object design, including attributes, constructors, methods, types, visibility, interfaces, dependencies, and class responsibilities.
- Before proposing changes to existing class members or contracts, inspect the approved UML, ODD, relevant requirements, source history, consumers, and tests. An unused member, lint warning, or successful test does not independently justify removing an existing design responsibility.
- Obtain explicit approval for the exact proposed object-design changes before implementation. Reconcile UML, ODD, and related design artifacts only after separate approval.
- Inspect the final diff for unauthorized file removals and object-design changes.
- Keep changes limited to files needed for the requested task. Do not modify unrelated files.
- Preserve the existing architecture, technologies, coding conventions, and documentation standards.
- Keep reusable methodology in the applicable skills instead of duplicating it in `AGENTS.md`.
- After an explicit decision is approved, implement it and synchronize affected instructions, skills, designs, implementation and documentation within the authorized scope promptly. Identify blocked artifacts and any separately required approval or verification; do not defer routine synchronization merely as a future follow-up or bypass existing approval requirements.
- Report inconsistencies among intended requirements, intended design, and current implementation. Do not resolve them by assumption.
- Obtain explicit approval before architectural changes, dependency upgrades, requirement changes, commits, pushes, or deployments.
- Do not run destructive Git commands.
- Verify source changes according to Section 8. Report results or explain why verification could not run.
- Do not create, modify, or delete files outside the requested scope.

## 11. RAD, SDD, and ODD structure and traceability

- Use the `bruegge-dutoit-documentation` skill whenever reviewing or revising these documents.

### Approved document baselines

| Document | Path               | Version | Git commit                                 |
| -------- | ------------------ | ------- | ------------------------------------------ |
| RAD      | `documents/RAD.md` | 3.13    | `679b5a19e465635354e6bb6bb6bcb8cd42d2cd37` |
| SDD      | `documents/SDD.md` | 2.10    | `073e434930ee8d54ab02a329332d85ae34be7cec` |
| ODD      | `documents/ODD.md` | 1.9     | `073e434930ee8d54ab02a329332d85ae34be7cec` |

- Preserve each approved document's headings, numbering, levels, order, templates, scenarios, use-case flows, analysis models, and interface descriptions. Obtain explicit user approval before structural, methodological, requirement, or design changes.
- For every revision, resolve the installed skill path, compare each changed document with a read-only copy of its approved Git baseline using the skill's `validate_structure.py compare` command, and review the content diff. A heading check alone does not establish semantic consistency. For an explicitly approved structural change, validate against the approved target as well and report authorized deviations.
- Update an individual document's approved baseline only after explicit user approval: identify an immutable Git commit containing the approved document, update that document's version and commit reference here, and validate subsequent revisions against that baseline. Obtain explicit approval before creating any required commit. Do not change the baseline references for unaffected documents or infer approval from the latest commit or working copy.
- If a required skill or approved baseline is unavailable, report the blocker before modifying the affected artifact.

### Artifact identifiers

Use independent, stable artifact ID sequences:

| Artifact                   | Prefix | Examples |
| -------------------------- | ------ | -------- |
| Functional requirements    | `F`    | F1, F2   |
| Nonfunctional requirements | `NF`   | NF1, NF2 |
| Scenarios                  | `SC`   | SC1, SC2 |
| Use cases                  | `UC`   | UC1, UC2 |
| Design goals               | `DG`   | DG1, DG2 |
| Test cases                 | `TC`   | TC1, TC2 |

- Preserve existing IDs and never recycle or renumber them.
- Propose and obtain approval for any mapping onto existing unnumbered artifacts before applying IDs; check project history for retired IDs before assigning new ones.