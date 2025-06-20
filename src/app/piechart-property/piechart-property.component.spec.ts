import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PiechartPropertyComponent } from './piechart-property.component';

describe('PiechartPropertyComponent', () => {
  let component: PiechartPropertyComponent;
  let fixture: ComponentFixture<PiechartPropertyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PiechartPropertyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PiechartPropertyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
