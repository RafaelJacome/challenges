import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Week5 } from './week5';

describe('Week5', () => {
  let component: Week5;
  let fixture: ComponentFixture<Week5>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Week5]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Week5);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
