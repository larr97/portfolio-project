/**
 * Represents a project in the portfolio application.
 *
 * @export
 * @class Project
 */
export class Project {

  /**
   * Unique identifier for the project.
   * @private
   * @type {number}
   */
  private id: number;

  /**
   * Title of the project.
   * @private
   * @type {string}
   */
  private name: string;

  /**
   * Full description of the project.
   * @private
   * @type {string}
   */
  private description: string;

   /**
   * Short description of the project.
   * @private
   * @type {string}
   */
  private summary: string;

  /**
   * Technologies used in this project.
   * @private
   * @type {string[]}
   */
  private technologies: string[];

  /**
   * URL of the live project, demo, or repository, or `null` if unavailable.
   * @private
   * @type {string | null}
   */
  private projectUrl: string | null;

  /**
   * Slug for the project.
   * @private
   * @type {string}
   */
  private slug: string;

  /**
   * Media URLs in display order, with the first URL used as the cover.
   * @private
   * @type {string[]}
   */
  private media: string[];

  /**
   * Creates an instance of Project.
   *
   * @param {number} id - Unique identifier for the project.
   * @param {string} name - Name of the project.
   * @param {string} description - Full description of the project.
   * @param {string} summary - Short description of the project.
   * @param {string[]} technologies - Technologies used in the project.
   * @param {string | null} projectUrl - URL of the live project, demo, or repository, or `null` if unavailable.
   * @param {string} slug - URL-friendly identifier for the project.
   * @param {string[]} media - Project media URLs, with the cover first.
   */
  constructor(
    id: number,
    name: string,
    description: string,
    summary: string,
    technologies: string[],
    projectUrl: string | null,
    slug: string,
    media: string[]
  ) {
    this.id = id;
    this.name = name;
    this.description = description;
    this.summary = summary;
    this.technologies = technologies;
    this.projectUrl = projectUrl;
    this.slug = slug;
    this.media = media;
  }

  /**
   * Gets the unique identifier of the project.
   *
   * @returns {number} The project ID.
   */
  public getId(): number { return this.id; }

  /**
   * Gets the name of the project.
   *
   * @returns {string} The project name.
   */
  public getName(): string { return this.name; }

  /**
   * Gets the full description of the project.
   *
   * @returns {string} The project description.
   */
  public getDescription(): string { return this.description; }

  /**
   * Gets the short description of the project.
   *
   * @returns {string} The project summary.
   */
  public getSummary(): string { return this.summary; }

  /**
   * Returns the technologies used in the project.
   *
   * @returns {string[]} The array of technology names.
   */
  public getTechnologies(): string[] { return this.technologies; }

  /**
   * Gets the URL of the live project, demo, or repository.
   *
   * @returns {string | null} The project URL or `null` if unavailable.
   */
  public getProjectUrl(): string | null { return this.projectUrl; }

  /**
   * Gets the URL-friendly identifier of the project.
   *
   * @returns {string} The project slug.
   */
  public getSlug(): string { return this.slug; }

  /**
   * Returns the media associated with the project.
   *
   * @returns {string[]} The array of media URLs.
   */
  public getMedia(): string[] { return this.media; }

  /**
   * Gets the first media URL as the project cover.
   *
   * @returns {string | null} The cover URL or `null` if no media is available.
   */
  public getMediaCover(): string | null {
    return this.media[0] ?? null;
  }

}