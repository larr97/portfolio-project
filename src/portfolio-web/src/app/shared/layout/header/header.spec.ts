import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { Router, provideRouter } from '@angular/router';
import { TranslateService, provideTranslateService } from '@ngx-translate/core';
import { BreakpointObserver, BreakpointState } from '@angular/cdk/layout';
import { MatMenuTrigger } from '@angular/material/menu';
import { MatSidenav } from '@angular/material/sidenav';
import { BehaviorSubject, filter, firstValueFrom } from 'rxjs';

import { Header } from './header';

@Component({ standalone: true, template: '' })
class ProjectsRoute {}

describe('Header', () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;
  let breakpointStates: BehaviorSubject<BreakpointState>;

  beforeEach(async () => {
    breakpointStates = new BehaviorSubject<BreakpointState>({ matches: false, breakpoints: {} });
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [
        provideRouter([{ path: 'projects', component: ProjectsRoute }]),
        { provide: BreakpointObserver, useValue: { observe: () => breakpointStates.asObservable() } },
        provideTranslateService()
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Header);
    component = fixture.componentInstance;
    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('en', {
      header: {
        menu: 'Menu',
        language: 'Language',
        colorTheme: 'Color Theme',
        openNavigationMenu: 'Open navigation menu',
        closeNavigationMenu: 'Close navigation menu',
        primaryNavigation: 'Primary navigation',
        drawerNavigation: 'Menu navigation'
      },
      route: { home: 'Home', projects: 'Projects', blog: 'Blog', docs: 'Docs' }
    });
    translate.setTranslation('es', {
      header: {
        menu: 'Menú',
        language: 'Idioma',
        colorTheme: 'Tema de color',
        openNavigationMenu: 'Abrir menú de navegación',
        closeNavigationMenu: 'Cerrar menú de navegación',
        primaryNavigation: 'Navegación principal',
        drawerNavigation: 'Navegación del menú'
      },
      route: { home: 'Inicio', projects: 'Proyectos', blog: 'Blog', docs: 'Documentación' }
    });
    translate.use('en');
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('TC27: should create', () => {
    expect(component).toBeTruthy();
  });

  it('TC28: uses header and navigation landmarks with native route links', () => {
    const host = fixture.nativeElement as HTMLElement;

    expect(host.querySelector('header')).not.toBeNull();
    expect(host.querySelector('main')).toBeNull();
    expect(host.querySelector('.toolbar-navigation')?.tagName).toBe('NAV');
    expect(host.querySelector('.toolbar-navigation a[href="/projects"]')).not.toBeNull();
    expect(host.querySelector('.toolbar-logo')?.tagName).toBe('A');
  });

  it('TC29: localizes drawer labels and control names in English and Spanish', async () => {
    const host = fixture.nativeElement as HTMLElement;
    const translate = TestBed.inject(TranslateService);
    const openButton = host.querySelector('.toolbar-menu-button') as HTMLButtonElement;
    const closeButton = host.querySelector('.sidebar-header button') as HTMLButtonElement;

    expect(openButton.getAttribute('aria-label')).toBe('Open navigation menu');
    expect(closeButton.getAttribute('aria-label')).toBe('Close navigation menu');
    expect(host.querySelector('.toolbar-navigation')?.getAttribute('aria-label')).toBe('Primary navigation');
    expect(host.querySelector('.sidebar-navigation')?.getAttribute('aria-label')).toBe('Menu navigation');
    expect(host.querySelector('.sidebar-title')?.textContent?.trim()).toBe('Menu');
    expect(host.querySelector('.language-label')?.textContent?.trim()).toBe('Language');
    expect(host.querySelector('.theme-label')?.textContent?.trim()).toBe('Color Theme');

    await firstValueFrom(translate.use('es'));
    fixture.detectChanges();

    expect(openButton.getAttribute('aria-label')).toBe('Abrir menú de navegación');
    expect(closeButton.getAttribute('aria-label')).toBe('Cerrar menú de navegación');
    expect(host.querySelector('.toolbar-navigation')?.getAttribute('aria-label')).toBe('Navegación principal');
    expect(host.querySelector('.sidebar-navigation')?.getAttribute('aria-label')).toBe('Navegación del menú');
    expect(host.querySelector('.sidebar-title')?.textContent?.trim()).toBe('Menú');
    expect(host.querySelector('.language-label')?.textContent?.trim()).toBe('Idioma');
    expect(host.querySelector('.theme-label')?.textContent?.trim()).toBe('Tema de color');
  });

  it('TC30: navigates by link and closes the drawer with focus restored to its trigger', async () => {
    const host = fixture.nativeElement as HTMLElement;
    const router = TestBed.inject(Router);
    const sidenav = fixture.debugElement.query(By.directive(MatSidenav)).componentInstance as MatSidenav;
    const openButton = host.querySelector('.toolbar-menu-button') as HTMLButtonElement;
    const closeButton = host.querySelector('.sidebar-header button') as HTMLButtonElement;
    const projectLink = host.querySelector('.toolbar-navigation a[routerLink="/projects"]') as HTMLAnchorElement;

    // The Karma viewport is desktop sized; expose the mobile trigger for this Sidenav test.
    openButton.style.display = 'flex';
    projectLink.click();
    await fixture.whenStable();
    expect(router.url).toBe('/projects');

    openButton.focus();
    const opened = firstValueFrom(sidenav.openedChange.pipe(filter((isOpen) => isOpen)));
    openButton.click();
    await opened;
    expect(sidenav.opened).toBeTrue();

    const closed = firstValueFrom(sidenav.openedChange.pipe(filter((isOpen) => !isOpen)));
    closeButton.click();
    await closed;
    expect(sidenav.opened).toBeFalse();
    expect(document.activeElement).toBe(openButton);

    const openedAgain = firstValueFrom(sidenav.openedChange.pipe(filter((isOpen) => isOpen)));
    openButton.click();
    await openedAgain;
    const dismissed = firstValueFrom(sidenav.openedChange.pipe(filter((isOpen) => !isOpen)));
    fixture.debugElement.query(By.directive(MatSidenav)).nativeElement.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', keyCode: 27, bubbles: true, cancelable: true })
    );
    await dismissed;
    expect(sidenav.opened).toBeFalse();
    expect(document.activeElement).toBe(openButton);
  });

  it('TC42: closes at the desktop breakpoint, restores scroll and Logo focus, and preserves focus when already closed', async () => {
    const host = fixture.nativeElement as HTMLElement;
    const sidenav = fixture.debugElement.query(By.directive(MatSidenav)).componentInstance as MatSidenav;
    const openButton = host.querySelector('.toolbar-menu-button') as HTMLButtonElement;
    const closeButton = host.querySelector('.sidebar-header button') as HTMLButtonElement;
    const logo = host.querySelector('.toolbar-logo') as HTMLAnchorElement;
    const projectsLink = host.querySelector('.toolbar-navigation a[routerLink="/projects"]') as HTMLAnchorElement;
    const originalOverflow = getComputedStyle(document.documentElement).overflow;
    const setDesktopBreakpoint = (matches: boolean) => {
      breakpointStates.next({ matches, breakpoints: { '(min-width: 992px)': matches } });
      fixture.detectChanges();
    };
    const menuPanelCount = () =>
      document.querySelectorAll('.cdk-overlay-container .mat-mdc-menu-panel').length;
    const getMenuTrigger = (selector: string) => {
      const button = fixture.debugElement.query(By.css(selector))!;
      return {
        button: button.nativeElement as HTMLButtonElement,
        trigger: button.injector.get(MatMenuTrigger)
      };
    };
    const openMenu = async (selector: string) => {
      const { button, trigger } = getMenuTrigger(selector);
      const menuOpened = firstValueFrom(trigger.menuOpened);
      button.click();
      await menuOpened;
      await fixture.whenRenderingDone();
      expect(menuPanelCount()).toBe(1);
      return trigger;
    };
    const openDrawerMenu = async (switcherSelector: string) => {
      openButton.style.display = 'flex';
      const drawerOpened = firstValueFrom(sidenav.openedChange.pipe(filter((isOpen) => isOpen)));
      openButton.focus();
      openButton.click();
      await drawerOpened;
      return openMenu(`.sidebar-settings ${switcherSelector} button`);
    };
    const closeDrawerMenuAtDesktop = async (switcherSelector: string) => {
      setDesktopBreakpoint(false);
      const trigger = await openDrawerMenu(switcherSelector);
      const drawerClosed = firstValueFrom(sidenav.openedChange.pipe(filter((isOpen) => !isOpen)));
      const menuClosed = firstValueFrom(trigger.menuClosed);
      setDesktopBreakpoint(true);
      await Promise.all([drawerClosed, menuClosed]);
      await fixture.whenRenderingDone();

      expect(sidenav.opened).toBeFalse();
      expect(trigger.menuOpen).toBeFalse();
      expect(menuPanelCount()).toBe(0);
      expect(getComputedStyle(document.documentElement).overflow).toBe(originalOverflow);
      expect(document.activeElement).toBe(logo);
      openButton.style.removeProperty('display');
    };

    openButton.style.display = 'flex';
    const opened = firstValueFrom(sidenav.openedChange.pipe(filter((isOpen) => isOpen)));
    openButton.focus();
    openButton.click();
    await opened;
    expect(sidenav.opened).toBeTrue();
    expect(getComputedStyle(document.documentElement).overflow).toBe('hidden');

    const rapidlyClosed = firstValueFrom(sidenav.openedChange.pipe(filter((isOpen) => !isOpen)));
    setDesktopBreakpoint(true);
    setDesktopBreakpoint(false);
    await rapidlyClosed;
    await fixture.whenStable();
    expect(sidenav.opened).toBeFalse();
    expect(getComputedStyle(document.documentElement).overflow).toBe(originalOverflow);
    expect(document.activeElement).not.toBe(logo);

    const reopened = firstValueFrom(sidenav.openedChange.pipe(filter((isOpen) => isOpen)));
    openButton.click();
    await reopened;
    openButton.style.removeProperty('display');
    const closedAtDesktop = firstValueFrom(sidenav.openedChange.pipe(filter((isOpen) => !isOpen)));
    setDesktopBreakpoint(true);
    await closedAtDesktop;
    await fixture.whenStable();
    expect(sidenav.opened).toBeFalse();
    expect(getComputedStyle(document.documentElement).overflow).toBe(originalOverflow);
    expect(document.activeElement).toBe(logo);

    await closeDrawerMenuAtDesktop('app-language-switcher');
    await closeDrawerMenuAtDesktop('app-theme-switcher');

    setDesktopBreakpoint(false);
    const languageMenu = await openDrawerMenu('app-language-switcher');
    const drawerClosed = firstValueFrom(sidenav.openedChange.pipe(filter((isOpen) => !isOpen)));
    const languageMenuClosed = firstValueFrom(languageMenu.menuClosed);
    closeButton.click();
    await Promise.all([drawerClosed, languageMenuClosed]);
    await fixture.whenRenderingDone();
    expect(sidenav.opened).toBeFalse();
    expect(languageMenu.menuOpen).toBeFalse();
    expect(menuPanelCount()).toBe(0);
    expect(getComputedStyle(document.documentElement).overflow).toBe(originalOverflow);
    expect(document.activeElement).toBe(openButton);
    openButton.style.removeProperty('display');

    projectsLink.focus();
    setDesktopBreakpoint(false);
    setDesktopBreakpoint(true);
    await fixture.whenStable();
    expect(sidenav.opened).toBeFalse();
    expect(document.activeElement).toBe(projectsLink);
    expect(getComputedStyle(document.documentElement).overflow).toBe(originalOverflow);
  });
});
