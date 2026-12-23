# Week 15 Progress Journal

## Overview
In Week 15, I built the reusable Header and Footer components I planned last week. Integrating Angular Material’s sidenav into the Header led me to revisit the navigation design in Figma and adjust the Language Switcher and Theme Switcher. I also updated the project documentation, reviewed how Angular fits the Entity–Control–Boundary architecture, and standardized how I write component inputs, inject dependencies, and document code across the application.

## Completed Tasks
- Implemented the **Header** using [Angular Material Sidenav](https://material.angular.dev/components/sidenav/overview) for navigation and created the reusable **Footer**.
- Revised the header and navigation layouts in Figma to match the Angular Material implementation. I used [Material Design Icons](https://www.figma.com/community/file/878585965681562011/material-design-icons) as a design reference and adjusted the appearance of both switchers to fit the new layout.
- Added boundary object descriptions for the Header and Footer to the **Requirements Analysis Document (RAD)** and **Object Design Document (ODD)**.
- Updated the **Class Association Diagram** to correct multiplicities, revise composition and aggregation relationships, and add missing associations.
- Replaced `@Input()` declarations with signal inputs using `input()` and migrated constructor-based dependency injection to `inject()` to follow Angular’s recommendations.
- Reviewed and standardized JSDoc comments across the application.
- Examined how Angular components, services, and data models relate to the **Entity–Control–Boundary (ECB)** architecture.

## Challenges
- Fitting both switchers into the revised navigation meant revisiting design decisions I had already made in Figma. I also had to check which changes affected the boundary object descriptions in the RAD and ODD.
- Correcting the class diagram required answering separate questions for each relationship. How many instances can participate? Does one object own the other? Can the two objects exist independently?
- Mapping Angular classes to ECB roles was challenging because a class’s Angular type alone didn’t tell me what responsibility it had in the portfolio.

## Lessons Learned

- I learned to compare the Figma layout with the Angular Material component early in the design process. In this case, the sidenav influenced how I arranged the header and both switchers.

### Mapping My Figma Design to `header.html`
I used the nine comments in `header.html` to label the design. The two outer rectangles show the Sidebar and Toolbar. Inside the Sidebar, the Menu title and close button share one header. The navigation links and settings each have their own section.

![Sidebar and Toolbar with numbered sections matching the nine HTML comments](sidenav-legend.png)

*Figure 1. Orange outlines the Sidebar and blue outlines the Toolbar. Purple and teal mark their respective inner sections. The Toolbar (5) and Toolbar logo (6) appear in both layouts. On mobile, the Toolbar menu button (9) opens the Sidebar (1). On desktop, the links (7) and settings (8) appear directly in the Toolbar.*

| #  | HTML comment             | Template element                        | Purpose                                                 |
|-----|--------------------------|-----------------------------------------|---------------------------------------------------------|
| 1   | Sidebar                  | `mat-sidenav.sidebar-menu`              | Slides over the page from the end edge.         |
| 2   | Sidebar header           | `div.sidebar-header`                    | Groups the Menu title and close button.                 |
| 3   | Sidebar navigation links | `nav.sidebar-navigation`                | Closes the sidebar when I select a route.               |
| 4   | Sidebar settings         | `div.sidebar-settings`                  | Pairs each switcher with a label and icon.              |
| 5   | Toolbar                  | `mat-sidenav-content.toolbar-container` | Contains the `mat-toolbar` element.                     |
| 6   | Toolbar logo             | `span.toolbar-logo`                     | Links to the home page.                                 |
| 7   | Toolbar navigation links | `nav.toolbar-navigation`                | Displays Home, Projects, Blog and Docs.                 |
| 8   | Toolbar settings         | `div.toolbar-settings`                  | Places both switchers after the divider.                |
| 9   | Toolbar menu button      | `button.toolbar-menu-button`            | Calls `sidebarMenu.toggle()` to open or close the menu. |

- I learned to classify each part of my portfolio by the job it does. For example, displaying a project, representing its data, and deciding whether a visitor can open its page are three separate responsibilities.

### How Angular Fits the Entity–Control–Boundary Architecture

| ECB role     | Angular elements in my portfolio                               | Responsibility                                                                                 |
|--------------|----------------------------------------------------------------|------------------------------------------------------------------------------------------------|
| **Boundary** | Pages, layouts, and UI components                              | Present information and receive user actions. The Header and Project Detail page are examples. |
| **Entity**   | Domain models                                                  | Represent the information the portfolio manages, such as a project and its slug.               |
| **Control**  | Services that coordinate application behavior and route guards | Apply rules and coordinate actions, such as checking whether the requested project exists.     |

#### Where Route Guards Fit
I group route guards under the **Routing Controller** in my design because they help decide whether navigation can proceed. In Angular, the [Router runs the guards configured for a route](https://angular.dev/guide/routing/route-guards).

- I learned to replace the `@Input()` decorator with the `input()` function and keep the same default value. For example, a switcher can show its icon by default.

### Migrating from `@Input()` to `input()`
**Before**
```ts
import { Input } from '@angular/core';

// Inside the switcher component
@Input() icon = true;
```

**After**
```ts
import { input } from '@angular/core';

// Inside the switcher component
readonly icon = input(true);
```

The switcher now reads the signal by calling `icon()`. In its template, `@if (icon)` becomes `@if (icon())`. The parent binding stays the same, so my sidebar can still use `<app-language-switcher [icon]="false"></app-language-switcher>`.

[Angular migration guide for signal inputs](https://angular.dev/reference/migrations/signal-inputs)

- I learned to move the dependency from the constructor parameter to a class field. Here’s an example using `ProjectsService`.

### Migrating from Constructor Injection to `inject()`
**Before**
```ts
constructor(private readonly projectsService: ProjectsService) {}
```

**After**
```ts
import { inject } from '@angular/core';

// Inside the component
private readonly projectsService = inject(ProjectsService);
```

I can still use `this.projectsService` as before. I removed the empty constructor in this example. If a constructor also initializes other values, I keep that logic in place.

[Angular migration guide for dependency injection](https://angular.dev/reference/migrations/inject-function)

- I learned that multiplicity tells me how many instances can participate in a relationship. Ownership is a separate question. To understand ownership, I ask what happens to the part when the whole is deleted. In both relationships, the diamond goes at the **whole** end of the line.

### Aggregation vs. Composition in UML
- **Aggregation (◇)** represents a whole–part relationship where the parts can exist independently. For example, deleting a collection can leave its projects available in the portfolio.
- **Composition (◆)** means a part belongs to at most one whole at a time. Deleting the whole also deletes the parts it still owns.

## Next Steps
- Begin implementing the **Home page** based on the Figma design, integrating the reusable components and responsive layout guidelines established in previous weeks.