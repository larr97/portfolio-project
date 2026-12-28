# Week 16 Progress Journal

## Overview
In Week 16, I focused on repository quality, test reliability, and the production delivery architecture. I established repository instructions and reusable engineering workflows, corrected outdated test specifications to match the current implementation, and reduced the initial bundle through stylesheet cleanup and route lazy loading. I then configured the application for static hosting with build-time prerendering, updated the approved design baselines, and recorded the document revisions with Git tags. Correcting the specifications addressed test drift; it did not establish complete requirements coverage.

## Completed Tasks
- Inspected the repository and developed `AGENTS.md` instructions for its architecture, testing, documentation, and approval practices. I created and adopted reusable software engineering skills for design-document work, UML review, and Git commits.
- Preserved the RAD, SDD, and ODD document structures. I assigned stable artifact identifiers and added requirements-to-design traceability. I validated the revised SDD and ODD structures against their approved baselines.
- Corrected outdated model specification imports and constructor arguments while preserving test identifiers and assertions. I corrected application specification setup and obsolete assertions, restoring all **27 unit tests**.
- Diagnosed the Angular LMDB process failure with status 134 as an execution-environment problem. The full test suite completed in an authorized environment using Node.js 22.23.2.
- Removed redundant Bootstrap Sass imports while retaining the full Bootstrap stylesheet. I lazy-loaded the Projects route. The measured initial production bundle sizes were **1,080.11 kB** originally, **1,068.55 kB** after stylesheet cleanup, **882.14 kB** after Projects lazy loading, and **878.57 kB** after the final static prerendering and translation corrections. The configured 1 MB initial error budget is satisfied; the 500 kB warning remains.
- Configured Angular for static production output and build-time prerendering. Generating route-specific HTML is part of this project's chosen static prerendering strategy; static hosting does not universally require prerendered route HTML. The Projects prerender rule obtains slugs from `ProjectsService`, keeping it as the single source of truth.
- Corrected translation loading during prerendering by using Angular's default Fetch backend. English translation files loaded during the build, and the normal production build succeeded with **nine generated static routes**.
- Verified generated route HTML and translated titles before JavaScript execution, including project names, summaries, and descriptions on all four project-detail pages. Browser checks covered direct navigation and refresh, route navigation, English and Spanish switching, theme persistence, and hydration.
- Updated SDD to version **2.10** and ODD to **1.9**, retaining RAD **3.13**. I updated the approved baselines in `AGENTS.md` and created and verified nine annotated document-version tags.

## Challenges
- Some model and application test failures came from outdated specifications and setup. Separating those defects from the status 134 execution-environment failure was necessary to restore the suite without changing production models or weakening assertions.
- Translation requests initially failed during prerendering. Changing the HTTP backend addressed translation loading while retaining the existing translation files, paths, and runtime language switching.
- The chosen static prerendering strategy requires route HTML to exist before deployment. The parameterized Projects route now supplies its prerender parameters from the existing project service so generated pages follow current project data.

## Lessons Learned
- A successful static build still uses a server bootstrap during build-time prerendering. That build step is separate from static production hosting, where the browser hydrates the generated HTML and runs the interactive application.
- Stable document versions, immutable baseline commits, structural validation, and annotated tags make document history easier to verify. The audit also surfaced a prior SDD 2.7 content change that kept the same version; its existing tag was preserved.
- Bundle improvements can come from removing redundant stylesheet processing and deferring a feature route while keeping the existing UI and functionality. Bundle-budget results do not by themselves establish the NF8 page-load target.

## Next Steps
- Review **F3** against the Figma homepage design, then begin implementing the Home page based on that design.
- Measure NF8 under documented network conditions.
- Complete comprehensive accessibility verification, validate behavior on the production host, and review the UML diagrams against the approved static prerendering architecture.