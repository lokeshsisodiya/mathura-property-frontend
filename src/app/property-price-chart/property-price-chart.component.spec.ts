import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PropertyPriceChartComponent } from './property-price-chart.component';

describe('PropertyPriceChartComponent', () => {
  let component: PropertyPriceChartComponent;
  let fixture: ComponentFixture<PropertyPriceChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PropertyPriceChartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PropertyPriceChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
