import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DynamicItem } from './dynamic-item';

describe('DynamicItem', () => {
  let component: DynamicItem;
  let fixture: ComponentFixture<DynamicItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DynamicItem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DynamicItem);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
