import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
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
export class Header {}