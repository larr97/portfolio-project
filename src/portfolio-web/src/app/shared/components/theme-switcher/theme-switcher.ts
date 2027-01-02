import { Component, ChangeDetectionStrategy, computed, input, inject, viewChild } from '@angular/core';
import { Theme } from '../../../core/theming/theme.model';
import { ThemeService } from '../../../core/theming/theme.service';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule, MatMenuTrigger } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Displays the current theme and allows the user to select a different one
 * from the themes provided by {@link ThemeService}.
 */
@Component({
  selector: 'app-theme-switcher',
  imports: [MatButtonModule, MatMenuModule, MatIconModule, TranslatePipe],
  templateUrl: './theme-switcher.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './theme-switcher.scss'
})
export class ThemeSwitcher {

  /** Service used to retrieve and change themes. */
  private readonly themeService = inject(ThemeService);

  /** References this switcher's Angular Material menu trigger. */
  private readonly menuTrigger = viewChild(MatMenuTrigger);

  /**
   * Input signal that controls which theme icon is displayed.
   *
   * Defaults to `true` for the fixed icon. When set to `false`, the
   * switcher displays the active theme's icon.
   *
   * @type {InputSignal<boolean>}
   */
  public icon = input<boolean>(true);

  /**
   * Read-only signal that derives the active theme's icon name from
   * {@link ThemeService}.
   *
   * @protected
   * @type {Signal<string>}
   */
  protected readonly label = computed(() => this.themeService.getCurrentTheme().getIcon());

  /**
   * Gets the currently active theme from the service.
   * 
   * @returns {Theme} The currently selected `Theme` object.
   */
  public getActiveTheme(): Theme {
    return this.themeService.getCurrentTheme();
  }

  /**
   * Gets the full list of available themes from the service.
   * 
   * @returns {Theme[]} An array of `Theme` objects.
   */
  public getThemesList(): Theme[] {
    return this.themeService.getThemes();
  }

  /**
   * Applies the selected theme through {@link ThemeService}.
   *
   * @param {Theme} theme - The theme selected by the user.
   */
  public setTheme(theme: Theme): void {
    this.themeService.changeTheme(theme);
  }

  /** Closes this switcher's open menu through Angular Material. */
  public closeMenu(): void {
    const menuTrigger = this.menuTrigger();
    if (menuTrigger?.menuOpen) {
      menuTrigger.closeMenu();
    }
  }

}
