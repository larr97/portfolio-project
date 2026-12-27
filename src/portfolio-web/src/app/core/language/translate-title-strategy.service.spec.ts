import { TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';

import { TranslateTitleStrategy } from './translate-title-strategy.service';

describe('TranslateTitleStrategy', () => {
  let service: TranslateTitleStrategy;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideTranslateService()]
    });
    service = TestBed.inject(TranslateTitleStrategy);
  });

  it('TC5: should be created', () => {
    expect(service).toBeTruthy();
  });
});
