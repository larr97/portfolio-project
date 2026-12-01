# Week 14 Progress Journal

## Overview
In Week 14, I focused on documenting and implementing a consistent structure for translating Figma designs into Angular implementations. I established guidelines for organizing HTML and SCSS, using Bootstrap and Angular Material appropriately, and maintaining responsive layouts while preserving the original design intent. I also created reusable shared components, including Section Title, Tech Chip, and Media Gallery, and implemented the Project Detail page based on my Figma design. During the design process, I reused the carousel component from the Bootstrap 5 Design System UI Kit in Figma and subsequently adjusted its implementation to accurately reflect the functionality and appearance of the actual Bootstrap Carousel.

## Completed Tasks
- Established and documented a Figma-to-Angular implementation structure based on the hierarchy of sections, containers, rows, columns, and Angular components. Defined the responsibilities of each element in the HTML hierarchy, guidelines for translating Figma layouts and properties into Angular HTML, Bootstrap, and custom SCSS, and guidelines for organizing SCSS according to the HTML structure while keeping component-specific styles within their respective component stylesheets.
- Documented responsive design principles and guidelines for translating Figma desktop and mobile layouts into Angular implementations.
- Created a reusable **Section Title** component to standardize section headings across the application.
- Created a reusable **Tech Chip** component to display project technologies consistently.
- Created a reusable **Media Gallery** component using the Bootstrap Carousel to display project images with navigation controls, indicators, and a fade transition.
- Implemented the **Project Detail page** based on my Figma design, integrating the Media Gallery component and adjusting the carousel implementation to accurately reflect the actual Bootstrap Carousel component.
- Updated the **Requirements Analysis Document (RAD)** and **Object Design Document (ODD)** to reflect the newly implemented shared components, including Section Title, Tech Chip, and Media Gallery.

## Challenges
- Establishing a consistent implementation structure required identifying the responsibilities of each HTML element and determining how they should relate to the original Figma hierarchy.
- Translating Figma layout properties into Angular and Bootstrap required distinguishing between properties that could be handled by existing framework utilities and those that required custom SCSS.
- Determining how to organize SCSS required maintaining consistency with the HTML hierarchy while avoiding unnecessary nesting, duplicated styles, and redundant CSS.
- Preserving the original Figma design across different screen sizes required understanding which layout properties needed to change between desktop and mobile views.
- Reproducing Figma typography accurately required identifying all relevant text properties, as overlooking line height and letter spacing resulted in visual differences and text clipping in the browser.
- Implementing the Bootstrap Carousel within a reusable Angular component required adapting Bootstrap's static HTML example to Angular bindings and loops while maintaining the carousel's functionality.
- Adjusting the carousel's image dimensions, aspect ratio, positioning, and navigation controls required custom SCSS to preserve the intended appearance and usability across different image backgrounds and screen sizes.
- Adapting the carousel used in my Figma design to the actual Bootstrap Carousel implementation required making adjustments to the component's HTML and SCSS to reproduce the intended design while retaining Bootstrap's built-in functionality.

## Lessons Learned
- I learned how to follow a consistent hierarchy when translating Figma designs into Angular implementations.
- I learned how to create reusable Angular components that encapsulate UI elements and their styling.
- I learned how to adapt Bootstrap components to Angular templates using property bindings, loops, and reusable component inputs.
- I learned how to translate Figma component layouts into Angular implementations while preserving the original design intent.

### 1. General Structure
I established a general HTML structure that follows the same hierarchy used in Figma when translating a design into Angular:

```html
<section-name>-section
└── .container <section-name>-container
    ├── .row
    │   └── .col
    ├── .row
    │   └── .col
    └── ...
```

Every section should have its own outer wrapper and an inner Bootstrap container.

The outer section controls the overall layout and spacing, while the container establishes the responsive content boundary and controls content alignment and width.

This structure provides a consistent foundation for organizing the different sections of the application while maintaining a clear separation between the overall section layout and its internal content.

### 2. HTML Responsibilities
I learned how to assign specific responsibilities to each element in the implementation hierarchy:

| Element              | Responsibility                                            |
| -------------------- | --------------------------------------------------------- |
| `.section`           | Defines the section boundary and overall layout.          |
| `.container`         | Establishes the responsive content boundary.              |
| `.row`               | Groups related elements into a layout row.                |
| `.col` / `.col-auto` | Defines the width and positioning of individual elements. |
| Angular components   | Encapsulate reusable UI elements and their functionality. |

For example, the Projects page follows this structure:

```html
<div class="projects-section">
  <div class="container projects-container">

    <div class="row header-row">
      <div class="col title-row">
        <app-section-title title="Projects" />
      </div>

      <div class="col description-row">
        <p>Some of the noteworthy projects I have built:</p>
      </div>
    </div>

    <!-- Additional section content -->

  </div>
</div>
```

This approach helped me understand how to translate the visual hierarchy from Figma into a structured Angular template without introducing unnecessary wrappers.

### 3. SCSS Responsibilities
I learned to organize SCSS following the same hierarchy as the HTML, keeping each level responsible for its own styling.

The responsibilities are:

- **Section:** Controls the overall layout, padding, alignment, and responsive behavior.
- **Container:** Controls internal layout, spacing, and content alignment.
- **Rows:** Control the arrangement and alignment of grouped elements.
- **Columns:** Control the positioning and alignment of individual elements.
- **Components:** Keep component-specific styling inside their respective component stylesheets.

Nested SCSS selectors can reflect the HTML hierarchy:

```scss
.projects-section {
  // Section-level styles

  .projects-container {
    // Container-level styles

    .header-row {
      // Row-level styles

      .title-row {
        // Column-level styles
      }

      .description-row {
        // Column-level styles
      }
    }
  }
}
```

This organization makes it easier to identify where each style belongs and maintain consistency between the HTML structure and its corresponding SCSS.

### 4. Figma-to-Code Translation Guidelines
I established a set of guidelines for translating Figma designs into Angular implementations while preserving the original design intent.

1. **Preserve Figma's hierarchy:** Translate the section → container → row → column structure into HTML.
2. **Respect layout orientation:** Reproduce the intended desktop and mobile arrangements.
3. **Use Bootstrap where appropriate:** Prefer Bootstrap containers, rows, columns, and responsive utilities instead of unnecessarily recreating their functionality with custom CSS.
4. **Translate relevant Figma properties:** Preserve useful spacing, alignment, sizing, and flex properties.
5. **Avoid redundant CSS:** Do not duplicate functionality already provided by Bootstrap or Angular Material.
6. **Keep responsive behavior explicit:** Use media queries when the design changes between breakpoints.
7. **Keep components reusable:** Use standalone Angular components for independently reusable UI elements.
8. **Translate typography properties completely:** When reproducing text from Figma, account for font family, font size, font weight, line height, and letter spacing. Do not assume that matching the font size and typography alone will reproduce the original appearance.

These guidelines help establish a consistent workflow for translating Figma properties into actual implementation code without blindly copying every property from the design.

Instead, each property should be evaluated to determine whether it is necessary, already provided by the frameworks, or requires custom styling.

### 5. Typography Translation
I learned that accurately reproducing typography requires translating all relevant text properties from Figma into CSS.

Initially, I was applying the typography settings and font size but overlooking line height and letter spacing. This caused differences between the Figma design and the browser rendering, including text being clipped at the bottom of certain letters, such as the letter `g` in the project name.

The relevant typography properties include:

| Figma Property | CSS Property     |
| -------------- | ---------------- |
| Font family    | `font-family`    |
| Font size      | `font-size`      |
| Font weight    | `font-weight`    |
| Line height    | `line-height`    |
| Letter spacing | `letter-spacing` |
| Text alignment | `text-align`     |

For example:

```scss
.project-name {
  font-family: var(--mat-sys-headline-medium-font);
  font-size: var(--mat-sys-headline-medium-size);
  font-weight: 600;
  line-height: var(--mat-sys-headline-medium-line-height);
  letter-spacing: var(--mat-sys-headline-medium-tracking);
}
```

The specific values should match the typography settings defined in Figma and the corresponding Angular Material typography tokens when applicable.

**The main lesson is that matching the font family and font size is not enough. Line height and letter spacing are also essential for preserving the intended typography and preventing visual inconsistencies or text clipping.**

### 6. Responsive Design
I learned to use a mobile-first approach when implementing responsive layouts.

The implementation should begin with the mobile layout and introduce desktop adjustments through media queries when necessary.

For example:

```scss
.section {
  // Mobile styles

  @media (min-width: 992px) {
    // Desktop adjustments
  }
}
```

Responsive changes should only be applied when required by the Figma design, including:

- Layout orientation.
- Padding and spacing.
- Alignment.
- Element positioning.
- Component dimensions.

This helped me understand that responsive behavior should be based on the actual differences between the desktop and mobile designs rather than introducing unnecessary media queries or arbitrary layout changes.

### 7. Reusable Shared Components
During this week, I implemented reusable UI components to improve consistency and reduce duplication throughout the portfolio application.

#### 7.1 Section Title
I created the `Section Title` component to standardize the presentation of section headings throughout the application.

The component encapsulates the heading presentation and its corresponding styling, allowing different sections to reuse the same structure while providing their own title through an input.

This reduces duplicated markup and makes it easier to maintain a consistent visual appearance across the application.

#### 7.2 Tech Chip
I created the `Tech Chip` component to display the technologies associated with projects using a consistent visual style.

The component encapsulates the chip's presentation, including padding, border radius, background color, text color, and typography. By using a reusable Angular component, the technology labels can be displayed consistently across different projects without repeating the same markup and styling.

#### 7.3 Media Gallery
I created the `Media Gallery` component to provide a reusable way of displaying project images within the application.

The component uses the [Bootstrap 5.3 Carousel](https://getbootstrap.com/docs/5.3/components/carousel/), allowing users to navigate between images using previous and next controls or indicators. I also incorporated the `carousel-fade` class to provide a fade transition between slides.

Instead of manually defining every carousel slide and indicator, I adapted the Bootstrap example to Angular using the `@for` directive, property bindings, and component inputs. The media array is passed to the component, allowing the carousel to generate its slides and indicators dynamically.

I also customized the carousel's SCSS to align with the Figma design, including:

- Responsive carousel width.
- A consistent 16:9 aspect ratio.
- Image sizing using `object-fit: cover`.
- Rounded corners.
- Circular navigation controls with semi-transparent backgrounds.
- Adjusted navigation icon dimensions and positioning.

This approach allowed me to reuse Bootstrap's existing carousel functionality while adapting its structure and appearance to the application's design.

### 8. General Rule
**Figma defines the structure and visual intent; Bootstrap and Angular Material provide the layout and UI foundations; custom SCSS handles the remaining design-specific details.**

The implementation should maintain consistency between the Figma hierarchy and the Angular component structure without introducing unnecessary wrappers, duplicated styles, or redundant layout properties.

This principle summarizes the overall approach I established for translating Figma designs into Angular implementations while keeping the code organized, reusable, responsive, and maintainable.

### 9. Project Detail Page Implementation
I implemented the Project Detail page based on my Figma design, translating its layout and visual structure into Angular HTML and SCSS. The design incorporates the reusable Media Gallery component, using the [Bootstrap 5 Design System UI Kit](https://www.figma.com/community/file/1044316192441037087/bootstrap-5-design-system-ui-kit) as a visual reference to maintain consistency with the actual Bootstrap component.

During implementation, I adapted the carousel's HTML and SCSS to match Bootstrap's actual structure and functionality, including dynamically generated slides and indicators, navigation controls, fade transitions, image sizing, and responsive dimensions. This allowed me to apply the Figma-to-Angular guidelines established earlier while integrating and customizing an existing Bootstrap component as a reusable Angular component.

## Next Steps
- Implement the reusable **Header** and **Footer** components to establish a consistent application layout.