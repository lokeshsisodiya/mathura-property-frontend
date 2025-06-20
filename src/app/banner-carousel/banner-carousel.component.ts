import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-banner-carousel',
  standalone: true,
  imports:[CommonModule],
  templateUrl: './banner-carousel.component.html',
  styleUrls: ['./banner-carousel.component.css']
})
export class BannerCarouselComponent {
  banners = [

    { image: '/assets/images/banner5.jpg', alt: 'Luxurious Property' },
    
    // { image: '../../', alt: 'Affordable Homes' },
    
    
  ];
}

