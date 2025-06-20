import { Component, OnInit } from '@angular/core';
import { EnquiryService } from '../enquiry.service';

@Component({
  selector: 'app-contact-list',
  standalone: false,
  templateUrl: './contact-list.component.html',
  styleUrls: ['./contact-list.component.css']
})
export class ContactListComponent implements OnInit {
    isSidebarOpen = false;

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
  contacts: any[] = [];

  constructor(private enquiryService: EnquiryService) {}

  ngOnInit(): void {
    this.loadContacts();
  }

  loadContacts(): void {
    this.enquiryService.getAllContacts().subscribe({
      next: (contacts) => {
        console.log('Contacts:', contacts);
        this.contacts = contacts;
      },
      error: (err) => {
        console.error('Failed to load contacts:', err);
      }
    });
  }
}

