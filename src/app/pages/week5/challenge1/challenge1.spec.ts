import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Challenge1 } from './challenge1';

describe('Challenge1', () => {
  let component: Challenge1;
  let fixture: ComponentFixture<Challenge1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Challenge1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Challenge1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
