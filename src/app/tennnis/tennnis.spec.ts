import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Tennnis } from './tennnis';

describe('Tennnis', () => {
  let component: Tennnis;
  let fixture: ComponentFixture<Tennnis>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tennnis]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Tennnis);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
