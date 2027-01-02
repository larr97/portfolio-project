import { BreakpointObserver } from '@angular/cdk/layout';
import { Component, ElementRef, effect, inject, untracked, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { map } from 'rxjs';

import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';

import { LanguageSwitcher } from '../../components/language-switcher/language-switcher';
import { ThemeSwitcher } from '../../components/theme-switcher/theme-switcher';

/**
 * Displays the portfolio header.
 *
 * Makes navigation links, translated labels, and the shared
 * {@link LanguageSwitcher} and {@link ThemeSwitcher} components
 * available to the header template.
 */
@Component({
  selector: 'app-header',
  imports: [
    RouterLink,
    TranslatePipe,

    // Angular Material
    MatButtonModule,
    MatToolbarModule,
    MatSidenavModule,
    MatIconModule,

    // Shared components
    LanguageSwitcher,
    ThemeSwitcher
  ],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  /** Provides the responsive breakpoint state for the Header layout. */
  private readonly breakpointObserver = inject(BreakpointObserver);

  /** References the existing Angular Material navigation drawer. */
  private readonly sidebarMenu = viewChild(MatSidenav);

  /** References the Logo link used to restore focus after desktop closure. */
  private readonly toolbarLogo = viewChild<ElementRef<HTMLAnchorElement>>('toolbarLogo');

  /** Tracks whether the viewport is at the existing desktop breakpoint. */
  private readonly isDesktop = toSignal(
    this.breakpointObserver.observe('(min-width: 992px)').pipe(map(({ matches }) => matches)),
    { initialValue: false }
  );

  /** Closes an open drawer on desktop and safely restores focus to the Logo. */
  private readonly closeDrawerAtDesktop = effect((onCleanup) => {
    const isDesktop = this.isDesktop();
    const sidebarMenu = this.sidebarMenu();
    const toolbarLogo = this.toolbarLogo();

    if (!isDesktop || !sidebarMenu || !toolbarLogo || !untracked(() => sidebarMenu.opened)) return;

    let isCurrentTransition = true;
    onCleanup(() => {
      isCurrentTransition = false;
    });

    void untracked(() => sidebarMenu.close()).then((result) => {
      if (
        !isCurrentTransition ||
        result !== 'close' ||
        !this.isDesktop() ||
        sidebarMenu.opened ||
        !toolbarLogo.nativeElement.isConnected
      ) {
        return;
      }

      toolbarLogo.nativeElement.focus();
    });
  });

  /**
   * Closes the switcher menus owned by the Sidenav.
   *
   * @param languageSwitcher - The Language Switcher rendered in the Sidenav.
   * @param themeSwitcher - The Theme Switcher rendered in the Sidenav.
   */
  protected closeDrawerMenus(
    languageSwitcher: LanguageSwitcher,
    themeSwitcher: ThemeSwitcher
  ): void {
    languageSwitcher.closeMenu();
    themeSwitcher.closeMenu();
  }
}
