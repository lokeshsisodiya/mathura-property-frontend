import { Component, OnInit } from '@angular/core';
import { EnquiryService } from '../enquiry.service';
// import { ChartType, ChartData } from 'chart.js';
import { ChartOptions, ChartType, ChartData } from 'chart.js/auto';
import { Router } from '@angular/router';
import { SidebarService } from '../sidebar.service';

@Component({
  selector: 'app-contact-list',
  standalone: false,
  templateUrl: './contact-list.component.html',
  styleUrls: ['./contact-list.component.css']
})
export class ContactListComponent implements OnInit {
    isSidebarOpen = false;
      // barChartData: any;
  // barChartOptions: ChartOptions = {};
  // barChartOptions: ChartOptions = {};

    pieChartLabels: string[] = [];
  pieChartData: ChartData<'bar', number[], string> = {
    labels: [],
    datasets: [{ data: [] }]
  };
  pieChartType: ChartType = 'bar';
    barChartData: ChartData<'bar', number[], string> = {
    labels: [],
    datasets: [{ data: [], label: 'Enquiries per Date' }]
  };
  barChartType: ChartType = 'bar';

  contacts: any[] = [];

  constructor(private enquiryService: EnquiryService,private router: Router,private sidebarService: SidebarService) {}

  // ngOnInit(): void {
  //   this.loadContacts();
  // }

  loadContacts(): void {
    this.enquiryService.getAllContacts().subscribe({
      next: (contacts) => {
        console.log('Contacts:', contacts);
        this.contacts = contacts;
        this.prepareChartData(contacts);
        this.prepareBarChart(contacts);
      },
      error: (err) => {
        console.error('Failed to load contacts:', err);
      }
    });
  }

  // prepareChartData(contacts: any[]): void {
  //   const nameCountMap: { [key: string]: number } = {};

  //   contacts.forEach(contact => {
  //     const name =  contact.phone;
  //     nameCountMap[name] = (nameCountMap[name] || 0) + 1;
  //   });

  //   this.pieChartLabels = Object.keys(nameCountMap);
  //   this.pieChartData = {
  //     labels: this.pieChartLabels,
  //     datasets: [
  //       {
  //         data: Object.values(nameCountMap)
  //       }
  //     ]
  //   };
  // }

  prepareChartData(contacts: any[]): void {
  const nameCountMap: { [key: string]: number } = {};

  contacts.forEach(contact => {
    const name = contact.phone;
    nameCountMap[name] = (nameCountMap[name] || 0) + 1;
  });

  this.pieChartLabels = Object.keys(nameCountMap);
  this.pieChartData = {
    labels: this.pieChartLabels,
    datasets: [
      {
        data: Object.values(nameCountMap),
        backgroundColor: [
          '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0',
          '#9966FF', '#FF9F40', '#66BB6A', '#D32F2F',
          '#1976D2', '#F06292', '#BA68C8', '#FFD54F'
        ],
        borderColor: '#fff',
        borderWidth: 2
      }
    ]
  };
}


   prepareChartData1(contacts: any[]): void {
    const nameCountMap: { [key: string]: number } = {};

    contacts.forEach(contact => {
      const name =  contact.email;
      nameCountMap[name] = (nameCountMap[name] || 0) + 1;
    });

    this.pieChartLabels = Object.keys(nameCountMap);
    this.pieChartData = {
      labels: this.pieChartLabels,
      datasets: [
        {
          data: Object.values(nameCountMap)
        }
      ]
    };
  }

  // prepareBarChart(contacts: any[]): void {
  //   const dateCountMap: { [date: string]: number } = {};

  //   contacts.forEach(contact => {
  //     const date = new Date(contact.createdAt).toLocaleDateString(); // Format: DD/MM/YYYY
  //     dateCountMap[date] = (dateCountMap[date] || 0) + 1;
  //   });

  //   this.barChartData = {
  //     labels: Object.keys(dateCountMap),
  //     datasets: [{ data: Object.values(dateCountMap), label: 'Enquiries per Date' }]
  //   };
  // }

  prepareBarChart(contacts: any[]): void {
  const dateCountMap: { [date: string]: number } = {};

  contacts.forEach(contact => {
    const date = new Date(contact.createdAt).toLocaleDateString(); // Format: DD/MM/YYYY
    dateCountMap[date] = (dateCountMap[date] || 0) + 1;
  });

  this.barChartData = {
    labels: Object.keys(dateCountMap),
    datasets: [
      {
        data: Object.values(dateCountMap),
        label: 'Enquiries per Date',
        backgroundColor: '#4B9CD3', // Bar color
        borderColor: '#2C3E50',     // Border color of each bar
        borderWidth: 1
      }
    ]
  };

  // this.barChartOptions = {
  //   responsive: true,
  //   maintainAspectRatio: false,
  //   scales: {
  //     x: {
  //       ticks: {
  //         color: '#333',
  //         font: { size: 14 }
  //       },
  //       grid: {
  //         display: false
  //       }
  //     },
  //     y: {
  //       beginAtZero: true,
  //       ticks: {
  //         color: '#333',
  //         font: { size: 14 }
  //       },
  //       grid: {
  //         color: '#ddd'
  //       }
  //     }
  //   },
  //   plugins: {
  //     legend: {
  //       labels: {
  //         color: '#000',
  //         font: { size: 16 }
  //       }
  //     },
  //     tooltip: {
  //       backgroundColor: '#fff',
  //       titleColor: '#000',
  //       bodyColor: '#000',
  //       borderColor: '#ccc',
  //       borderWidth: 1
  //     }
  //   }
  // };
}

pieChartOptions: ChartOptions = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top',
      labels: {
        color: '#000',
        font: { size: 14 }
      }
    },
    tooltip: {
      backgroundColor: '#fff',
      titleColor: '#000',
      bodyColor: '#000',
      borderColor: '#ccc',
      borderWidth: 1
    }
  }
};

barChartOptions: ChartOptions = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top',
      labels: {
        color: '#000',
        font: { size: 14 }
      }
    },
    tooltip: {
      backgroundColor: '#fff',
      titleColor: '#000',
      bodyColor: '#000',
      borderColor: '#ccc',
      borderWidth: 1
    }
  }
};
  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

    logout() {
  localStorage.removeItem('token');
  console.log('Token deleted from localStorage');
  this.router.navigate(['/login']);
}

  ngOnInit(): void {
       this.sidebarService.sidebarStatus$.subscribe(status => {
      this.isSidebarOpen = status;
      
    });
    this.loadContacts();
  }

}

 