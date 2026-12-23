import { Injectable, inject } from '@angular/core';
import { TitleStrategy, RouterStateSnapshot } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Title } from '@angular/platform-browser';

/**
 * Extends Angular's {@link TitleStrategy} to translate page titles
 * with `@ngx-translate/core`.
 *
 * Uses the active language when `updateTitle()` runs. Changing the
 * language requires another call to refresh the document title.
 */
@Injectable({
  providedIn: 'root'
})
export class TranslateTitleStrategy extends TitleStrategy {

  /** Service used to translate route title keys. */
  private readonly translate = inject(TranslateService);

  /** Angular service used to set the document title. */
  private readonly title = inject(Title);

  /**
   * Creates an instance of TranslateTitleStrategy.
   *
   * @param {TranslateService} translate - Service used to translate route title keys.
   * @param {Title} title - Angular service used to set the document title.
   */
  constructor() {
    super(); // Initialize the parent TitleStrategy class
  }

  /**
   * Updates the document title using the route title as a translation key.
   *
   * @param {RouterStateSnapshot} snapshot - Router state used to resolve the title key.
   *
   * @remarks
   * If `buildTitle(snapshot)` returns an empty or missing key, the document
   * title remains unchanged. Otherwise, `translate.instant()` resolves the
   * key synchronously and `Title.setTitle()` applies the result.
   */
  override updateTitle(snapshot: RouterStateSnapshot): void {
    const titleKey = this.buildTitle(snapshot); // Get `title` from route data
    if (titleKey) {
      const translated = this.translate.instant(titleKey);
      this.title.setTitle(translated);
    }
  }
}