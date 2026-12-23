import { Injectable, inject, signal } from '@angular/core';
import { Theme } from './theme.model';
import { DOCUMENT } from '@angular/common';

/**
 * Manages the available themes and the active theme for the application.
 *
 * Updates the theme class on the document body and stores the selected
 * theme code in `localStorage` when available.
 *
 * @export
 * @class ThemeService
 */
@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  /**
   * Document whose body receives the theme class.
   * @private
   * @type {Document}
   */
  private readonly document = inject(DOCUMENT);

  /**
   * List of available {@link Theme} entities.
   * @private
   * @type {Theme[]}
   */
  private themes: Theme[] = [
    new Theme(1, 'Light', 'light', 'flare'),
    new Theme(2, 'Light High Contrast', 'hc-light', 'light_mode'),
    new Theme(3, 'Dark', 'dark', 'dark_mode'),
    new Theme(4, 'Dark High Contrast', 'hc-dark', 'brightness_1')
  ];

  /**
   * Writable signal holding the selected theme.
   *
   * Initializes with the first configured theme (`light`).
   * The `changeTheme()` method updates the signal after applying the body class.
   *
   * @private
   * @type {WritableSignal<Theme>}
   */
  private currentTheme = signal<Theme>(this.themes[0]);

  /**
   * Creates an instance of ThemeService.
   *
   * Restores the saved theme from `localStorage` when available. If the
   * code is missing, empty, or unknown, applies the first configured theme.
   */
  constructor() {

    let storedTheme = this.currentTheme().getCode();

    if (typeof window !== 'undefined' && window.localStorage) {
      storedTheme = localStorage.getItem('theme') 
      ?? this.themes[0].getCode();
    }

    this.changeTheme(this.getThemeByCode(storedTheme));
  }

  /**
   * Gets the currently active theme.
   * 
   * @returns {Theme} The currently selected `Theme` object.
   */
  public getCurrentTheme(): Theme {
    return this.currentTheme();
  } 

  /**
   * Gets the list of all available themes.
   * 
   * @returns {Theme[]} The service's original theme array. Its first element
   * serves as the default theme.
   */
  public getThemes(): Theme[] {
    return this.themes;
  }

  /**
   * Finds a theme by its code.
   *
   * @param {string} code - The theme code to look up.
   * @returns {Theme} The matching theme or the first configured theme
   * if no code matches.
   */
  public getThemeByCode(code: string): Theme {
    return this.themes.find(theme => theme.getCode() === code) 
    ?? this.themes[0];
  }

  /**
   * Applies the selected theme to the document body and updates the active
   * theme signal. Saves the theme code in `localStorage` when available.
   *
   * @param {Theme} theme - The theme to apply.
   *
   * @remarks
   * Reapplies the body class even when the signal already holds the selected
   * theme so the default class is applied during initialization.
   */
  public changeTheme(theme: Theme): void {
    // Remove old theme class and apply new one
    this.document.body.classList.remove(this.currentTheme().getCode());
    this.document.body.classList.add(theme.getCode());

    // Update current theme state
    this.currentTheme.set(theme);

    // Persist to localStorage
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem('theme', theme.getCode());
    }
  }
}