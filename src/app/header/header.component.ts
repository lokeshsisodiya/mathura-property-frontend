import { Component, OnInit,EventEmitter, Output } from '@angular/core';
import { EnquiryService } from '../enquiry.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SidebarService } from '../sidebar.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  
    @Output() sidebarToggle = new EventEmitter<void>();

  // toggleSidebar() {
  //   this.sidebarToggle.emit(); 
  // }
    toggleSidebar() {
    this.sidebarService.toggleSidebar();
  }
  userName: string = '';
  isLoggedIn: boolean = false;
  isMenuOpen: boolean = false; 
  

  constructor(private enquiryService: EnquiryService,private sidebarService: SidebarService) {}

  ngOnInit(): void {
    const token = localStorage.getItem('token');
    if (token) {
      this.isLoggedIn = true;

      this.enquiryService.getCurrentUser().subscribe({
        next: (user) => {
          console.log('Current user:', user);
          // this.userName = user.firstName + ' ' + user.lastName;
          this.userName = user.email
        },
        error: () => {
          this.isLoggedIn = true;
        }
      });
    }
  }

  logout(): void {
    localStorage.removeItem('token');
    this.isLoggedIn = false;
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;  // ✅ Add this
  }
}
