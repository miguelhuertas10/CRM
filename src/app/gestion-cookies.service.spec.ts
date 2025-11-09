import { TestBed } from '@angular/core/testing';

import { GestionCookiesService } from './gestion-cookies.service';

describe('GestionCookiesService', () => {
  let service: GestionCookiesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GestionCookiesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
