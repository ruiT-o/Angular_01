import { TestBed } from '@angular/core/testing';
import { ProductData } from '../models/productdata';


describe('Product', () => {
  let service: ProductData;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductData);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
