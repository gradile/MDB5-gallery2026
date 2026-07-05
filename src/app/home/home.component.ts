import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { MdbCarouselModule } from 'mdb-angular-ui-kit/carousel';
import { CommonModule } from '@angular/common';
import { ImagesServiceService } from '../services/images-service.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MdbCarouselModule, CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  carouselData: any[] = [];
  constructor(private carouselDataService: ImagesServiceService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    console.log('Home loaded');
    this.carouselDataService.getCarouselData().subscribe((data: any) => {
      this.carouselData = data;
      console.log(data);
      this.cdr.detectChanges();
    });
  }
}
