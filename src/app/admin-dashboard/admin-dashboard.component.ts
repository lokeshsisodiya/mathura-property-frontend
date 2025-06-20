// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-admin-dashboard',
//   imports: [],
//   templateUrl: './admin-dashboard.component.html',
//   styleUrl: './admin-dashboard.component.css'
// })
// export class AdminDashboardComponent {

// }

import { EnquiryService } from '../enquiry.service';
import { SidebarService } from '../sidebar.service';
import { Router } from '@angular/router';

import { Component, OnInit } from '@angular/core';

@Component({
  standalone:false,
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {

  totalProperties: number = 120;
  totalEnquiries: number = 35;
  totalContacts: number = 18;

      isSidebarOpen = false;

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
  properties: any[] = [];

  filterLocation = '';
  filterMinPrice: number | null = null;
  filterMaxPrice: number | null = null;

  constructor(private enquiryService: EnquiryService,private sidebarService: SidebarService,private router: Router) {}

  ngOnInit(): void {
    this.enquiryService.getAllProperties().subscribe({
      next: (res) => this.properties = res,
      error: (err) => console.error('Failed to load properties', err)
    });
      this.sidebarService.sidebarStatus$.subscribe(status => {
      this.isSidebarOpen = status;
    });
  }

  get filteredProperties() {
    return this.properties.filter(p => {
      const matchesLocation = this.filterLocation
        ? p.location.toLowerCase().includes(this.filterLocation.toLowerCase())
        : true;
      const matchesMinPrice = this.filterMinPrice != null ? p.price >= this.filterMinPrice : true;
      const matchesMaxPrice = this.filterMaxPrice != null ? p.price <= this.filterMaxPrice : true;
      return matchesLocation && matchesMinPrice && matchesMaxPrice;
    });
  }
    logout() {
  localStorage.removeItem('token');
  console.log('Token deleted from localStorage');
  this.router.navigate(['/login']);
}
  

}

