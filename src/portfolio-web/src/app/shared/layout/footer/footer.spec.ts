import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslateService, provideTranslateService } from '@ngx-translate/core';
import { firstValueFrom } from 'rxjs';

import { Footer } from './footer';

describe('Footer', () => {
  let component: Footer;
  let fixture: ComponentFixture<Footer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Footer],
      providers: [provideTranslateService()]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Footer);
    component = fixture.componentInstance;
    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('en', {
      footer: { copyright: '© 2026 | Designed and coded by Luis Rodriguez' }
    });
    translate.setTranslation('es', {
      footer: { copyright: '© 2026 | Diseñado y desarrollado por Luis Rodriguez' }
    });
    await firstValueFrom(translate.use('en'));
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('TC26: should create', () => {
    expect(component).toBeTruthy();
  });

  it('TC40: renders the copyright content inside a semantic footer landmark', () => {
    const host = fixture.nativeElement as HTMLElement;

    expect(host.querySelector('footer.footer-section')).not.toBeNull();
    expect(host.querySelector('footer .footer-container .copyright-row .copyright-text')?.textContent?.trim())
      .toBe('© 2026 | Designed and coded by Luis Rodriguez');
  });

  it('TC41: localizes the copyright and author credit in English and Spanish', async () => {
    const host = fixture.nativeElement as HTMLElement;
    const translate = TestBed.inject(TranslateService);
    const credit = host.querySelector('.copyright-text');

    expect(credit?.textContent?.trim()).toBe('© 2026 | Designed and coded by Luis Rodriguez');

    await firstValueFrom(translate.use('es'));
    fixture.detectChanges();
    await fixture.whenStable();

    expect(credit?.textContent?.trim()).toBe('© 2026 | Diseñado y desarrollado por Luis Rodriguez');
  });
});
