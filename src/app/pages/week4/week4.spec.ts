import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Week4 } from './week4';

describe('Week4', () => {
  let component: Week4;
  let fixture: ComponentFixture<Week4>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Week4]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Week4);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
