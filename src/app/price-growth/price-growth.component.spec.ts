import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PriceGrowthComponent } from './price-growth.component';

describe('PriceGrowthComponent', () => {
  let component: PriceGrowthComponent;
  let fixture: ComponentFixture<PriceGrowthComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PriceGrowthComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PriceGrowthComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
