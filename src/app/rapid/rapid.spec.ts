import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Rapid } from './rapid';

describe('Rapid', () => {
  let component: Rapid;
  let fixture: ComponentFixture<Rapid>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Rapid]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Rapid);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
