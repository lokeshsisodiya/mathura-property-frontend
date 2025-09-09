import { Component, OnInit } from '@angular/core';
import { EnquiryService } from '../enquiry.service';
import { SidebarService } from '../sidebar.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-property-list',
  standalone: false,
  templateUrl: './property-list.component.html',
  styleUrls: ['./property-list.component.css']
})
export class PropertyListComponent implements OnInit {

    isSidebarOpen = false;

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
  properties: any[] = [];
  selectedPropertyForChart: any = null;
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

