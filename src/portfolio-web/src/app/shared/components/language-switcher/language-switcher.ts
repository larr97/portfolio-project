import { Component, computed, input, ChangeDetectionStrategy, inject, viewChild } from '@angular/core';
import { LanguageService } from '../../../core/language/language.service';
import { Language } from '../../../core/language/language.model';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule, MatMenuTrigger } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Displays the current language and allows the user to select a different one
 * from the languages provided by {@link LanguageService}.
 */
@Component({
  selector: 'app-language-switcher',
  imports: [MatButtonModule, MatMenuModule, MatIconModule, TranslatePipe],
  templateUrl: './language-switcher.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './language-switcher.scss'
})
export class LanguageSwitcher {

  /** Service used to retrieve and change languages. */
  private readonly languageService = inject(LanguageService);

  /** References this switcher's Angular Material menu trigger. */
  private readonly menuTrigger = viewChild(MatMenuTrigger);

  /**
   * Input signal that controls whether the language icon is displayed.
   * Defaults to `true`.
   *
   * @type {InputSignal<boolean>}
   */
  public icon = input<boolean>(true);

  /**
   * Read-only signal that derives the selected language's name from
   * `currentLanguageSignal` in {@link LanguageService}.
   *
   * @protected
   * @type {Signal<string>}
   */
  protected label = computed(() => this.languageService.currentLanguageSignal().getName());

  /**
   * Creates an instance of the LanguageSwitcher component.
    */
  constructor() {
  }

  /**
   * Returns the currently selected language.
   *
   * @returns {Language} The current language entity.
   */
  public getActiveLanguage(): Language {
    return this.languageService.getCurrentLanguage();
  }
  
  /**
   * Gets the full list of available languages from the service.
   *
   * @returns {Language[]} An array of `Language` objects.
   */
  public getLanguagesList(): Language[] {
    return this.languageService.getLanguages();
  }

  /**
   * Passes the selected language to {@link LanguageService}.
   *
   * @param {Language} lang - The language selected by the user.
   */
  public setLanguage(lang: Language): void {
    this.languageService.changeLanguage(lang);
  }

  /** Closes this switcher's open menu through Angular Material. */
  public closeMenu(): void {
    const menuTrigger = this.menuTrigger();
    if (menuTrigger?.menuOpen) {
      menuTrigger.closeMenu();
    }
  }

}
