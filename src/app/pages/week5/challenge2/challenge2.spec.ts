import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Challenge2 } from './challenge2';

describe('Challenge2', () => {
  let component: Challenge2;
  let fixture: ComponentFixture<Challenge2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Challenge2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Challenge2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
