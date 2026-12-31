import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { MatButtonHarness } from '@angular/material/button/testing';
import { MatIcon } from '@angular/material/icon';
import { MatMenuHarness } from '@angular/material/menu/testing';
import { TranslateService, provideTranslateService } from '@ngx-translate/core';
import { By } from '@angular/platform-browser';
import { firstValueFrom } from 'rxjs';

import { ThemeService } from '../../../core/theming/theme.service';
import { ThemeSwitcher } from './theme-switcher';

@Component({
  imports: [ThemeSwitcher],
  template: '<app-theme-switcher [icon]="showFixedIcon()"></app-theme-switcher>'
})
class ThemeSwitcherHost {
  public readonly showFixedIcon = signal(true);
}

describe('ThemeSwitcher', () => {
  let component: ThemeSwitcher;
  let fixture: ComponentFixture<ThemeSwitcher>;
  let loader: HarnessLoader;
  let themeService: ThemeService;
  let translate: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ThemeSwitcher, ThemeSwitcherHost],
      providers: [provideTranslateService()]
    })
    .compileComponents();

    translate = TestBed.inject(TranslateService);
    translate.setTranslation('en', {
      shared: {
        theme: {
          change: 'Change color theme',
          noneAvailable: 'No themes available',
          light: 'Light',
          'hc-light': 'Light High Contrast',
          dark: 'Dark',
          'hc-dark': 'Dark High Contrast'
        }
      }
    });
    translate.setTranslation('es', {
      shared: {
        theme: {
          change: 'Cambiar tema de color',
          noneAvailable: 'No hay temas disponibles',
          light: 'Claro',
          'hc-light': 'Claro de Alto Contraste',
          dark: 'Oscuro',
          'hc-dark': 'Oscuro de Alto Contraste'
        }
      }
    });
    await firstValueFrom(translate.use('en'));

    themeService = TestBed.inject(ThemeService);
    themeService.changeTheme(themeService.getThemeByCode('light'));
    fixture = TestBed.createComponent(ThemeSwitcher);
    component = fixture.componentInstance;
    loader = TestbedHarnessEnvironment.loader(fixture);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('TC25: should create', () => {
    expect(component).toBeTruthy();
  });

  it('TC35: localizes the trigger name and hides the decorative icon', async () => {
    const trigger = await loader.getHarness(MatButtonHarness);
    const triggerElement = fixture.nativeElement.querySelector('button[mat-icon-button]') as HTMLButtonElement;
    const icon = triggerElement.querySelector('mat-icon');

    expect(triggerElement.getAttribute('aria-label')).toBe('Change color theme');
    expect(await trigger.getText()).toBe('');
    expect(icon?.getAttribute('aria-hidden')).toBe('true');

    await firstValueFrom(translate.use('es'));
    fixture.detectChanges();
    await fixture.whenStable();

    expect(triggerElement.getAttribute('aria-label')).toBe('Cambiar tema de color');
  });

  it('TC36: lists all themes, disables the active option, and applies a selection', async () => {
    const menu = await loader.getHarness(MatMenuHarness);
    await menu.open();

    const items = await menu.getItems();
    expect(items.length).toBe(4);
    expect(await items[0].getText()).toBe('Light');
    expect(await items[0].isDisabled()).toBe(true);
    expect(await items[3].getText()).toBe('Dark High Contrast');
    expect(await items[3].isDisabled()).toBe(false);
    expect(document.querySelector('.cdk-overlay-container mat-icon')?.getAttribute('aria-hidden')).toBe('true');

    await menu.clickItem({ text: 'Dark High Contrast' });
    await fixture.whenStable();

    expect(themeService.getCurrentTheme().getCode()).toBe('hc-dark');
    expect(document.body.classList.contains('hc-dark')).toBe(true);
    expect(await menu.isOpen()).toBe(false);
  });

  it('TC37: responds to both fixed-icon and active-theme-icon variants', async () => {
    const hostFixture = TestBed.createComponent(ThemeSwitcherHost);
    const host = hostFixture.nativeElement as HTMLElement;
    hostFixture.detectChanges();

    await hostFixture.whenStable();
    const getIconName = (): string => hostFixture.debugElement.query(By.directive(MatIcon)).componentInstance.fontIcon;
    const themeIcons = [
      ['light', 'flare'],
      ['hc-light', 'light_mode'],
      ['dark', 'dark_mode'],
      ['hc-dark', 'brightness_1']
    ] as const;

    for (const [themeCode] of themeIcons) {
      themeService.changeTheme(themeService.getThemeByCode(themeCode));
      hostFixture.detectChanges();
      await hostFixture.whenStable();
      expect(getIconName()).withContext(`fixed icon for ${themeCode}`).toBe('format_color_fill');
    }

    hostFixture.componentInstance.showFixedIcon.set(false);
    hostFixture.detectChanges();
    await hostFixture.whenStable();
    expect(host.querySelector('button[mat-icon-button]')?.getAttribute('aria-label')).toBe('Change color theme');

    for (const [themeCode, expectedIcon] of themeIcons) {
      themeService.changeTheme(themeService.getThemeByCode(themeCode));
      hostFixture.detectChanges();
      await hostFixture.whenStable();
      expect(getIconName()).withContext(`active theme icon for ${themeCode}`).toBe(expectedIcon);
    }
  });

  it('TC38: closes the theme menu with Escape and restores focus to its trigger', async () => {
    const menu = await loader.getHarness(MatMenuHarness);
    const trigger = await loader.getHarness(MatButtonHarness);
    await menu.open();
    const [darkItem] = await menu.getItems({ text: 'Dark' });
    await darkItem.focus();

    document.activeElement?.dispatchEvent(new KeyboardEvent('keydown', {
      key: 'Escape',
      code: 'Escape',
      keyCode: 27,
      which: 27,
      bubbles: true
    }));
    await fixture.whenStable();

    expect(await menu.isOpen()).toBe(false);
    expect(await trigger.isFocused()).toBe(true);
  });

  it('TC39: localizes the empty-menu fallback', async () => {
    spyOn(component, 'getThemesList').and.returnValue([]);
    fixture.detectChanges();
    await fixture.whenStable();

    const menu = await loader.getHarness(MatMenuHarness);
    await menu.open();
    const [emptyItem] = await menu.getItems();
    expect(await emptyItem.getText()).toBe('No themes available');
    expect(await emptyItem.isDisabled()).toBe(true);

    await firstValueFrom(translate.use('es'));
    fixture.detectChanges();
    await fixture.whenStable();
    expect(await emptyItem.getText()).toBe('No hay temas disponibles');
  });
});
