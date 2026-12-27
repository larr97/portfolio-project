import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TechChip } from './tech-chip';

describe('TechChip', () => {
  let component: TechChip;
  let fixture: ComponentFixture<TechChip>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TechChip]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TechChip);
    fixture.componentRef.setInput('technology', 'Angular');
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('TC24: should create', () => {
    expect(component).toBeTruthy();
  });
});
