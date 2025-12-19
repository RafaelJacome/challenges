import { TestBed } from '@angular/core/testing';

import { Amburguer } from './amburguer';

describe('Amburguer', () => {
  let service: Amburguer;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Amburguer);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
