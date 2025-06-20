import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnquiryBarChartComponent } from './enquiry-bar-chart.component';

describe('EnquiryBarChartComponent', () => {
  let component: EnquiryBarChartComponent;
  let fixture: ComponentFixture<EnquiryBarChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnquiryBarChartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EnquiryBarChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
