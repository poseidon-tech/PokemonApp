import { TestBed } from '@angular/core/testing';

import { Pokemonapi } from './pokemonapi';

describe('Pokemonapi', () => {
  let service: Pokemonapi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Pokemonapi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
