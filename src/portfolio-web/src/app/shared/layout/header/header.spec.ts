import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { Router, provideRouter } from '@angular/router';
import { TranslateService, provideTranslateService } from '@ngx-translate/core';
import { MatSidenav } from '@angular/material/sidenav';
import { filter, firstValueFrom } from 'rxjs';

import { Header } from './header';

@Component({ standalone: true, template: '' })
class ProjectsRoute {}

describe('Header', () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [
        provideRouter([{ path: 'projects', component: ProjectsRoute }]),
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
});
