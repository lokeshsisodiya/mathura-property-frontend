import { Component,Input } from '@angular/core';
import { EnquiryService } from '../enquiry.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-property-card',
  standalone:false,
  templateUrl: './property-card.component.html',
  // styleUrl: './property-card.component.css',
  styleUrls: ['./property-card.component.css'],
})
export class PropertyCardComponent {
  @Input() property: any;

  contactName = '';
  contactPhone = '';

  constructor(private enquiryService: EnquiryService) {}

  sendEnquiry() {
    if (!this.contactName || !this.contactPhone) {
      alert('Please fill name and phone');
      return;
    }

    const enquiry = {
      propertyTitle: this.property.title,
      location: this.property.location,
      price: this.property.price,
      name: this.contactName,
      phone: this.contactPhone,
      date: new Date()
    };

    this.enquiryService.sendEnquiry(enquiry).subscribe({
      next: () => {
        alert('Enquiry sent successfully!');
        this.contactName = '';
        this.contactPhone = '';
      },
      error: () => {
        alert('Failed to send enquiry.');
      }
    });
  }
}