import { TestBed } from '@angular/core/testing';
import { ServiceFavoris } from './service-favoris';

describe('ServiceFavoris', () => {
  let service: ServiceFavoris;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServiceFavoris);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
