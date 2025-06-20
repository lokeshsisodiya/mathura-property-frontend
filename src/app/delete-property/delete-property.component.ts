// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-delete-property',
//   imports: [],
//   templateUrl: './delete-property.component.html',
//   styleUrl: './delete-property.component.css'
// })
// export class DeletePropertyComponent {

// }

import { Component, OnInit } from '@angular/core';
import { EnquiryService } from '../enquiry.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-delete-property',
  standalone: false,
  templateUrl: './delete-property.component.html',
  styleUrls: ['./delete-property.component.css']
})
export class DeletePropertyComponent implements OnInit {

    properties: any[] = [];

  constructor(private enquiryService: EnquiryService) {}

  ngOnInit(): void {
    this.fetchProperties();
  }

  fetchProperties(): void {
    this.enquiryService.getAllProperties().subscribe((data) => {
      this.properties = data;
    });
  }

  deleteProperty(id: string): void {
    Swal.fire({
      title: 'Are you sure?',
      text: 'This property will be permanently deleted!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.isConfirmed) {
        this.enquiryService.deleteProperty(id).subscribe({
          next: () => {
            Swal.fire('Deleted!', 'Property has been deleted.', 'success');
            this.fetchProperties();
          },
          error: () => {
            Swal.fire('Error!', 'Failed to delete property.', 'error');
          }
        });
      }
    });
  }
  
}
