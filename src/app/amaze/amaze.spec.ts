import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Amaze } from './amaze';

describe('Amaze', () => {
  let component: Amaze;
  let fixture: ComponentFixture<Amaze>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Amaze]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Amaze);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
