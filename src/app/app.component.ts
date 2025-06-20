import { Component,EventEmitter, Output } from '@angular/core';
import { ThemeToggleComponent } from './theme-toggle/theme-toggle.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  // styleUrl: './app.component.css',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'property-dealers';
  //   isSidebarOpen = false;

  // toggleSidebar() {
  //   this.isSidebarOpen = !this.isSidebarOpen;
  // }
      @Output() sidebarToggle = new EventEmitter<void>();

  toggleSidebar() {
    this.sidebarToggle.emit();  // 🔴 Event emit होगा parent component में
  }
  userName: string = '';
  isLoggedIn: boolean = false;
  isMenuOpen: boolean = false; 
}
