import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TranslateService, provideTranslateService } from '@ngx-translate/core';
import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { MatButtonHarness } from '@angular/material/button/testing';
import { MatMenuHarness } from '@angular/material/menu/testing';
import { LanguageService } from '../../../core/language/language.service';

import { LanguageSwitcher } from './language-switcher';

@Component({
  imports: [LanguageSwitcher],
  template: '<app-language-switcher [icon]="showIcon()"></app-language-switcher>'
})
class LanguageSwitcherHost {
  public readonly showIcon = signal(true);
}

describe('LanguageSwitcher', () => {
  let component: LanguageSwitcher;
  let fixture: ComponentFixture<LanguageSwitcher>;
  let loader: HarnessLoader;
  let languageService: LanguageService;
  let translate: TranslateService;
  let storedLanguage: string | null;

  beforeEach(async () => {
    storedLanguage = window.localStorage.getItem('lang');
    window.localStorage.setItem('lang', 'en');

    await TestBed.configureTestingModule({
      imports: [LanguageSwitcher, LanguageSwitcherHost],
      providers: [provideRouter([]), provideTranslateService()]
    })
    .compileComponents();

    translate = TestBed.inject(TranslateService);
    translate.setTranslation('en', {
      shared: { language: { change: 'Change language. Current language: {{language}}', noneAvailable: 'No languages available' } }
    });
    translate.setTranslation('es', {
      shared: { language: { change: 'Cambiar idioma. Idioma actual: {{language}}', noneAvailable: 'No hay idiomas disponibles' } }
    });
    fixture = TestBed.createComponent(LanguageSwitcher);
    component = fixture.componentInstance;
    loader = TestbedHarnessEnvironment.loader(fixture);
    languageService = TestBed.inject(LanguageService);
    languageService.changeLanguage(languageService.getLanguageByCode('en'));
    await fixture.whenStable();
  });

  afterEach(() => {
    if (storedLanguage === null) {
      window.localStorage.removeItem('lang');
    } else {
      window.localStorage.setItem('lang', storedLanguage);
    }
  });

  it('TC20: should create', () => {
    expect(component).toBeTruthy();
  });

  it('TC31: keeps the visible current language and provides a localized accessible name', async () => {
    const trigger = await loader.getHarness(MatButtonHarness);
    const triggerElement = fixture.nativeElement.querySelector('button[matButton]') as HTMLButtonElement;

    expect(await trigger.getText()).toContain('English');
    expect(triggerElement.getAttribute('aria-label')).toBe('Change language. Current language: English');

    languageService.changeLanguage(languageService.getLanguageByCode('es'));
    await fixture.whenStable();

    expect(await trigger.getText()).toContain('Español');
    expect(triggerElement.getAttribute('aria-label')).toBe('Cambiar idioma. Idioma actual: Español');
  });

  it('TC32: opens the language menu and selects a language while disabling the active option', async () => {
    const menu = await loader.getHarness(MatMenuHarness);
    await menu.open();

    const english = await menu.getItems({ text: /English/ });
    const spanish = await menu.getItems({ text: /Español/ });
    expect(english.length).toBe(1);
    expect(await english[0].isDisabled()).toBe(true);
    expect(await spanish[0].isDisabled()).toBe(false);

    await menu.clickItem({ text: /Español/ });
    await fixture.whenStable();

    expect(await menu.isOpen()).toBe(false);
    expect(languageService.getCurrentLanguage().getCode()).toBe('es');
    expect(await menu.getTriggerText()).toContain('Español');
  });

  it('TC33: dismisses with Escape and restores focus to the trigger', async () => {
    const menu = await loader.getHarness(MatMenuHarness);
    const trigger = await loader.getHarness(MatButtonHarness);
    await menu.open();
    const [activeItem] = await menu.getItems({ text: /Español/ });
    await activeItem.focus();

    const focusedElement = document.activeElement;
    focusedElement?.dispatchEvent(new KeyboardEvent('keydown', {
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

  it('TC34: supports the icon and text-only trigger variants', async () => {
    const hostFixture = TestBed.createComponent(LanguageSwitcherHost);
    const hostLoader = TestbedHarnessEnvironment.loader(hostFixture);
    const trigger = await hostLoader.getHarness(MatButtonHarness);
    await hostFixture.whenStable();

    expect(await trigger.getText()).toContain('English');
    expect(hostFixture.nativeElement.querySelector('mat-icon[fontIcon="translate"]')).not.toBeNull();

    hostFixture.componentInstance.showIcon.set(false);
    await hostFixture.whenStable();

    expect(await trigger.getText()).toContain('English');
    expect(hostFixture.nativeElement.querySelector('mat-icon[fontIcon="translate"]')).toBeNull();
  });
});
