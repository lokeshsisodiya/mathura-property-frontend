// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-about',
//   imports: [],
//   templateUrl: './about.component.html',
//   styleUrl: './about.component.css'
// })
// export class AboutComponent {

// }

import { Component } from '@angular/core';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarService } from '../sidebar.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone:false,
  // imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
    constructor(private sidebarService: SidebarService,private router: Router) {}
  locationItems = [
    {
      title: 'Connectivity',
      open: false,
      content: [
        'National Heighway NH19',
        'Ajhai Railway Station'
      ]
    },
    {
      title: 'Schools',
      open: false,
      content: [
        'St Anselm’s Pink City School – 9 Mins',
        'Gyan Vihar School – 4 Mins',
        'St. Edmunds – 10 Mins'
      ]
    },
    {
      title: 'Hospital',
      open: false,
      content: [
        'Kd Medical Hospital & Reaserch center',
        'S.K.S Ayurvedic collage'
      ]
    },
    {
      title: 'Entertainment Centers',
      open: false,
      content: [
        'thim parkes Akbarpur '
      ]
    },
      {
      title: 'Temples',
      open: false,
      content: [
        'Prem mandir',
        'Chardham temple',
        'Skone Temple',
        'Loutes temple',
        'Janmbhumi'
      ]
    },
      {
      title: 'university',
      open: false,
      content: [
        'Gla university',
        'Sanskriti university',
        'GL bajaj',
        'SKS collage'
      ]
    }
  ];

  faqItems = [
    {
      question: 'Why is Mansion Royale a perfect buy for me?',
      answer: 'Because of its prime location, design, and amenities.',
      open: false
    },
    {
      question: 'What facilities are included in the clubhouse?',
      answer: 'Swimming pool, gym, indoor games, and more.',
      open: false
    },
    {
      question: 'What type of properties are offered in Mansion Royale?',
      answer: 'Apartments and penthouses.',
      open: false
    },
    {
      question: 'How can I book an apartment at Mansion Royale?',
      answer: 'You can contact us via website or phone to schedule a visit.',
      open: false
    },
    {
      question: 'Is Mansion Royale a RERA-approved property?',
      answer: 'Yes, it is fully RERA approved.',
      open: false
    }
  ];

  toggleLocation(item: any) {
    item.open = !item.open;
  }

  toggleFAQ(faq: any) {
    faq.open = !faq.open;
  }
    toggleItem(item: any) {
    item.open = !item.open;
  }

      isSidebarOpen: boolean = false;

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

    ngOnInit(): void {
       this.sidebarService.sidebarStatus$.subscribe(status => {
      this.isSidebarOpen = status;
    });
  }

    logout() {
  localStorage.removeItem('token');
  console.log('Token deleted from localStorage');
  this.router.navigate(['/login']);
}
}

