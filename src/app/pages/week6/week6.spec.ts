import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Week6 } from './week6';

describe('Week6', () => {
  let component: Week6;
  let fixture: ComponentFixture<Week6>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Week6]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Week6);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
