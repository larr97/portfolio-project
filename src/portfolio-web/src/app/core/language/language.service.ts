import { Injectable, signal, inject } from '@angular/core';
import { TranslateService } from "@ngx-translate/core";
import { Language } from './language.model';
import { TranslateTitleStrategy } from './translate-title-strategy.service';
import { Router } from '@angular/router';

/**
 * Manages the supported languages and the current language selection.
 *
 * Coordinates language changes with {@link TranslateService}, saves the
 * selected code in `localStorage` when available, and requests a title
 * update through {@link TranslateTitleStrategy}.
 *
 * @export
 * @class LanguageService
 */
@Injectable({
  providedIn: 'root'
})
export class LanguageService {

  /**
   * Registers languages and activates translations.
   * @private
   * @type {TranslateService}
   */
  private readonly translate = inject(TranslateService);

  /**
   * Updates the translated page title.
   * @private
   * @type {TranslateTitleStrategy}
   */
  private readonly titleStrategy = inject(TranslateTitleStrategy);

  /**
   * Provides the current route snapshot for title updates.
   * @private
   * @type {Router}
   */
  private readonly router = inject(Router);

  /**
   * List of supported {@link Language} entities.
   * @private
   * @type {Language[]}
   */
  private languages: Language[] = [  
    new Language(1, 'English', 'en', '🇺🇸'),
    new Language(2, 'Español', 'es', '🇪🇸')
  ];
  
  /**
   * Writable signal holding the selected language.
   *
   * Starts with English, the first supported language. The service updates
   * the signal in `changeLanguage()` before requesting translations.
   *
   * @private
   * @type {WritableSignal<Language>}
   */
  private currentLanguage = signal<Language>(this.languages[0]);

  /**
   * Public reference to the same writable signal as `currentLanguage`.
   *
   * The `readonly` modifier prevents reassignment of the property.
   * Calling `set()` directly bypasses the side effects of `changeLanguage()`.
   *
   * ```ts
   * public label = computed(() => this.languageService.currentLanguageSignal().getName());
   * ```
   *
   * @public
   * @readonly
   * @type {WritableSignal<Language>}
   */
  public readonly currentLanguageSignal = this.currentLanguage;

  /**
   * Creates an instance of LanguageService.
   *
   * Registers the supported language codes and sets English as the default
   * for translations. Activates the language stored under `lang` or falls
   * back to English if the code is missing, empty, or unsupported.
   */
  constructor() {

    // Check if a language is stored in localStorage
    let storedLang = this.currentLanguage().getCode(); // Default to the first language in the list
    if (typeof window !== 'undefined' && window.localStorage) {
      storedLang = localStorage.getItem('lang') || this.currentLanguage().getCode(); // Fallback to the default language if nothing is stored
    }

    // Initialize the translation service
    let languageCodes = this.languages.map(lang => lang.getCode());   // List of language codes
    this.translate.addLangs(languageCodes);                           // Add available languages to the translation service
    this.translate.setDefaultLang('en');                              // Default language, fallback if nothing else matches

    // Calls the changeLanguage method with the stored language or defaults to English
    this.changeLanguage(this.getLanguageByCode(storedLang));
  }

  /**
   * Gets the currently active Language object.
   *
   * @returns {Language} The active language entity.
   */
  public getCurrentLanguage(): Language {
    return this.currentLanguage();
  }

  /**
   * Gets the list of supported languages.
   *
   * @returns {Language[]} The service's original language array. Its first
   * entry serves as the fallback for unsupported codes.
   */
  public getLanguages(): Language[] {
    return this.languages;
  }

  /**
   * Finds a supported language by its code.
   *
   * @param {string} code - The language code to look up (e.g., `en` or `es`).
   * @returns {Language} The matching language or the first supported language
   * if no code matches.
   */
  public getLanguageByCode(code: string): Language {
    return this.languages.find(lang => lang.getCode() === code)
      ?? this.languages[0];
  }

  /**
   * Changes the application's active language.
   *
   * Sets the signal, saves the code in `localStorage` when available, and
   * calls `translate.use()` even when the language is already selected.
   *
   * @param {Language} lang - The language to activate.
   *
   * @remarks
   * When `translate.use()` emits, requests a title update using the router
   * state snapshot available at that time.
   */
  public changeLanguage(lang: Language): void {
    // Update the current language
    this.currentLanguage.set(lang);

    // Store the new language in localStorage (only in browser)
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem('lang', this.currentLanguage().getCode());
    }
    
    // Use the new language in the translation service
    this.translate.use(this.currentLanguage().getCode()).subscribe(() => {
      // Set the browser title based on the current language and route
      this.titleStrategy.updateTitle(this.router.routerState.snapshot);
    });

  }

}