## Object Design Document (ODD) for Software Engineer Portfolio
Version: 1.9  
Date: 2026-12-27  
Author: Luis Rodriguez

### 1. Introduction

#### 1.1 Object design trade-offs

- **Framework Choice (Build vs. Buy):** The project uses Angular, a well-established framework, rather than building a custom frontend from scratch. This choice leverages existing tools and community support to accelerate development, at the cost of learning curve and some framework-imposed constraints.
- **Application Architecture (SPA vs. Multi-Page):** The portfolio is implemented as a Single-Page Application (SPA). The build generates route-specific HTML files for static hosting, and after Angular hydrates the requested page, in-app navigation dynamically updates the UI without full page reloads. This supports faster navigation and smoother transitions during continued use.
- **Rendering Strategy (Build-time prerendering vs. Request-time server rendering):** Angular prerenders configured routes during the build, including project-detail routes for known project slugs. The static host serves the generated HTML without rendering requests in production. Angular hydrates that HTML and runs the interactive application in the browser. This retains static hosting and browser-side application execution, while requiring a build and redeployment when route content changes.
- **Hosting Approach (Static vs. Dynamic):** By opting for static hosting, the project prioritizes security, ease of maintenance, and performance. However, this limits the ability to implement dynamic server-side logic or personalized backend services.
- **Persistence Mechanism (In-browser Storage vs. Backend Storage):** User preferences (e.g., theme, language) are stored locally using browser storage. This approach offers fast access and reduces server dependencies but limits cross-device synchronization and persistence reliability.
- **UI Design (Component-based Reusability vs. Custom Styling):** Using CSS Grid, Flexbox, and Angular Material supports UI development and ensures consistency, balancing between customization flexibility and development efficiency.

#### 1.2 Interface documentation guidelines

- **Component Naming:** Angular components are named using **PascalCase** (e.g., `ProjectList`), following the [Angular Style Guide](https://angular.dev/style-guide) for consistency and readability.
- **File Naming:** Use **kebab-case** (hyphens to separate words) for file names. For example, a component named `UserProfile` should have a file named `user-profile.ts`. File names should clearly describe the contents of the file and reflect the primary class or component it contains.
- **Methods:** Use **camelCase** for function and method names. Name methods with verb phrases that clearly indicate the action performed (e.g., `loadProjects()`, `changeTheme()`) to improve code clarity.
- **Properties:** Variables and class properties use **camelCase** (e.g., `isDarkMode`, `currentLanguage`), in line with TypeScript and JavaScript conventions.
- **Events:** Name event handlers based on what they **do**, not based on the triggering event. For example, prefer `saveUser()` over `onClick()`. This makes the purpose of the method clearer and more reusable.
- **Comments:** Use **TypeScript JSDoc-style comments** to document classes, methods, and interfaces. This supports automatic documentation tools like **Compodoc** and improves long-term maintainability.


#### 1.3 Definitions, acronyms, and abbreviations

- **HTML:** HyperText Markup Language 
- **CSS:** Cascading Style Sheets  
- **SPA:** Single-Page Application  
- **RAD:** Requirements Analysis Document 
- **SDD:** System Design Document  
- **ODD:** Object Design Document  
 
#### 1.4 References

- Web development frameworks and libraries documentation:
  - [HTML](https://developer.mozilla.org/en-US/docs/Web/HTML) — Comprehensive documentation on HTML elements and best practices.
  - [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS) — Detailed CSS reference and guides on styling web pages.
  - [Angular](https://angular.dev/overview) — Official Angular framework overview and documentation.
  - [Angular Material](https://material.angular.io/) — Documentation for Angular’s Material Design component library.
  - [TypeScript](https://www.typescriptlang.org/docs) — Language documentation covering TypeScript syntax and features.
  - [Compodoc](https://compodoc.app/) — Documentation tool for Angular applications generating static documentation from code comments.
- Project documents and design prototypes:  
  - [Web Design Figma Prototype](https://www.figma.com/proto/BckiGF230fNRprznGKNyZi/Website?node-id=21-101&t=z6c1uPhNA7Ls2fbo-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=21%3A101&show-proto-sidebar=1) — Interactive UI/UX prototype showcasing the intended look and behavior of the portfolio website.
  - [Requirements Analysis Document (RAD)](https://github.com/larr97/portfolio-project/blob/main/documents/RAD.md) — Contains the nonfunctional requirements, functional requirements, analysis object model, and dynamic model used to guide system design.
  - [System Design Document (SDD)](https://github.com/larr97/portfolio-project/blob/main/documents/SDD.md) — Contains architectural design, subsystem decomposition, and service descriptions for the portfolio project.
- Academic References:
  - Bruegge, B., & Dutoit, A. H. (2009). [*Object-oriented software engineering: Using UML, patterns, and Java™*](https://www.pearson.com/en-us/subject-catalog/p/object-oriented-software-engineering-using-uml-patterns-and-java/P200000003319/9780136061250) (3rd ed.). Prentice Hall. — Served as the primary reference for software engineering methodology, UML modeling, and design process throughout the project.

### 2. Packages

This section outlines the decomposition of the application into packages and their corresponding roles within the codebase. Each package aligns with a functional subsystem or shared utility in the Angular project. The structure follows Angular’s recommended modular organization to improve scalability and maintainability.

- **core:** Provides application-wide services and logic, organized into functional subsystems:
  - **projects:** 
    - `project.model.ts`: Type definition for a project entity.
    - `projects.service.ts`: Handles project data retrieval.
    - `project-detail-guard.ts`: Ensures that navigation to a specific project-detail view is allowed only if the project exists.
  - **resume:** Handles resume display logic and download functionality.
    - `resume.model.ts`: Type definition for resume data and structure.
    - `resume.service.ts`: Provides methods to fetch, download, or update resume information.
  - **theming:** Manages light/dark mode switching and persistence.
    - `theme.model.ts`: Type definition for theme settings and structure.
    - `theme.service.ts`: Handles theme switching, stores user preferences, and applies them across the application.
  - **language:** Manages internationalization and language switching.
    - `language.model.ts`: Type definition for language options and translations.
    - `language.service.ts`: Provides methods to get/set the current language and load translation resources.
    - `translate-title-strategy.service.ts`: Updates the document title dynamically based on the active language and route.

- **shared:** Contains reusable UI components and styling shared across multiple features:
  - **header, footer:** Layout components used throughout the application.
  - **components:** Reusable interactive elements including:
     - **media-gallery**
      - `media-gallery.ts`: Defines a reusable media gallery component and accepts an array of media items and a unique carousel ID as inputs.
      - `media-gallery.html`: Template for displaying media items using a Bootstrap carousel, including navigation buttons and indicators.
      - `media-gallery.scss`: Provides consistent styling for the media gallery, including image sizing, aspect ratio, navigation controls, and responsive layout.
    - **tech-chip**
      - `tech-chip.ts`: Defines a reusable technology chip component and accepts the technology name as an input.
      - `tech-chip.html`: Template for displaying the technology name.
      - `tech-chip.scss`: Provides consistent styling for technology chips across the application.
    - **section-title**
      - `section-title.ts`: Defines a reusable section title component and accepts the section title as an input.
      - `section-title.html`: Template for displaying the section title.
      - `section-title.scss`: Provides consistent styling for section titles across the application.
    - **project-card**
      - `project-card.ts`: Displays a single project’s information as a card and handles card-specific interactions.
      - `project-card.html`: Template for the project card layout, including title, summary, media, and action buttons.
      - `project-card.scss`: Styles specific to the project card component.
    - **download-resume**
      - `download-resume-button.ts`: Handles logic for downloading the resume.
      - `download-resume-button.html`: Template for the download button layout.
      - `download-resume-button.scss`: Styles for the download resume button component.  
    - **theme-switcher**
      - `theme-switcher.ts`: Manages light/dark mode toggling logic.
      - `theme-switcher.html`: Template for the theme toggle interface.
      - `theme-switcher.scss`: Styles for the theme-switcher component.
    - **language-switcher**
      - `language-switcher.ts`: Handles language selection logic and updates.
      - `language-switcher.html`: Template for the language selection dropdown or toggle.
      - `language-switcher.scss`: Styles for the language-switcher component.

- **pages:** Contains routed feature modules representing distinct sections of the application:
  - **home:**
    - `home.ts`: The main landing view of the site.
    - `home.html`: Template for the home view layout.
    - `home.scss`: Styles for the home page.
    - `education.model.ts`: Type definition for education items.
    - `certification.model.ts`: Type definition for certifications.
    - `job.model.ts`: Type definition for professional experience.
  - **project:** 
    - `project.ts`: Displays the project list.
    - `project.html`: Template for the project list view layout.
    - `project.scss`: Styles for the projects page.
    - **project-detail:** 
      - `project-detail.ts`: Displays detail for a specific project.
      - `project-detail.html`: Template for the project detail layout, including description, media, and technologies.
      - `project-detail.scss`: Styles specific to the project detail page.
  - **blog:** 
    - `blog.ts`: Blog list and summaries.
    - `blog-post.ts`: Displays full blog post content.
    - `blog-post.model.ts`: Type definition for blog entries.
    - `blog.service.ts`: Fetches blog post data from API or local storage.
  - **docs:**
    - `docs.ts`: Documentation index or content view.
    - `document.model.ts`: Type definition for documentation entries.

- **routing:** Defined in `app.routes.ts`, centralizes application route configuration, enabling navigation within the Single-Page Application (SPA) context.

- **public:** Stores static resources including downloadable resumes and translation files used for i18n:
  - **resume:** PDF files in English and Spanish.
  - **i18n:** Translation key-value pairs (`en.json`, `es.json`).

- **root**: `app.ts` bootstraps the application. `app.html` serves as the main layout, embedding routing and global components like the header and footer.

### 3. Class Interfaces

This section outlines the public interfaces of the classes and services used in the application. Each class exposes operations, attributes, and interactions with other classes or packages. Interface details include method signatures, input/output parameters, return values, and exceptions.

Given the modular nature of the application and the frequency of interface revisions, detailed specifications are automatically generated and maintained using [Compodoc](https://compodoc.app/). This ensures synchronization between the design documentation and the source code.

For complete interface specifications, refer to the [Interface Documentation](https://larr97.github.io/portfolio-project/documents/compodoc/index.html).

These generated pages include:
- Class and interface descriptions
- Method and property declarations
- Module relationships
- Component hierarchies
- Cross-references between related services and components

> **Note:** All relevant classes and methods are documented in the code using JSDoc-style TypeScript comments. These are updated regularly to reflect design evolution.

### 4. Glossary

#### A  
- **Angular**: A TypeScript-based web application framework used to develop the front end of the portfolio as a modular single-page application (SPA).  
- **App**: The root module in the Angular application, responsible for bootstrapping the main components and importing feature modules.  

#### B  
- **Blog Subsystem**: A routed page module that presents blog entries or reflections authored by the developer.  

#### C  
- **Component**: A self-contained building block in Angular consisting of a TypeScript class, HTML template, and SCSS/CSS styles.  
- **Core**: A shared service layer that provides singleton logic for resume download, theme switching, and language switching.  
- **CSS (Cascading Style Sheets)**: A styling language used to define the look and layout of HTML components.

#### D  
- **Docs Subsystem**: A routed page module that provides structured documentation or technical guides related to the portfolio.  
- **Download Resume Service**: A core service that manages the download functionality of resume files in different languages.

#### F  
- **Footer Component**: A shared UI element at the bottom of every page that provides additional navigation or branding information.

#### H  
- **Header Component**: A shared top-level UI element containing the main navigation and global actions (e.g., theme and language menu).  
- **Home Subsystem**: The landing page of the application, showcasing an overview of the portfolio owner.   
- **HTML (HyperText Markup Language)**: The standard language used to structure content for display in web browsers.  

#### I  
- **Internationalization (i18n)**: A system feature that enables support for multiple languages by dynamically switching translation files.  

#### J  
- **JavaScript**: A high-level scripting language that powers dynamic behavior in web applications; used indirectly via TypeScript.

#### L  
- **Language Subsystem**: A service module that allows users to switch the application's language via UI controls and `localStorage`.  
- **localStorage**: A browser-based key-value store used to persist user settings like theme and language preferences.

#### M  
- **Material Design**: A visual design standard by Google emphasizing usability and clarity, used as inspiration for UI styling.  

#### P  
- **Pages**: A feature that organizes all routed pages of the application such as Home, Blog, Projects, and Docs.  
- **Portfolio**: A personal website built to showcase a developer’s work, achievements, and contact information.  
- **Projects Subsystem**: A routed page module that displays a list of personal or academic projects, including descriptions and metadata.
- **Public Folder**: A directory used to store static files such as images, PDFs, and localization files.

#### R  
- **Resume Subsystem**: A functional module in the core services responsible for accessing and downloading resume files.  
- **Routing Subsystem**: A configuration in Angular that maps URL paths to components, enabling navigation without full page reloads.

#### S  
- **SCSS (Sassy CSS)**: A CSS preprocessor syntax used in Angular components to define style rules with variables, nesting, and mixins.  
- **Shared**: Exporting UI components and layout elements reused throughout the application.  
- **Single-Page Application (SPA)**: A web application model where navigation occurs within a single HTML document, improving performance and user experience.  

#### T  
- **Theming Subsystem**: A core service that manages the light/dark mode feature of the application interface.  
- **TypeScript**: A statically typed superset of JavaScript used throughout the application for writing safer and more maintainable code.

#### U  
- **UI (User Interface)**: The visual layer of the application through which users interact with the system.  
- **Usability**: The degree to which the application is intuitive, efficient, and satisfying for the user to operate.

#### W  
- **WCAG (Web Content Accessibility Guidelines)**: A set of international standards for ensuring digital content is accessible to people with disabilities.  