import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface CarouselImage {
  index: number;
  image: string;
  caption: string;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class ImagesServiceService {

  constructor(private http: HttpClient) { }

  getCarouselData(): Observable<CarouselImage[]> {
    return this.http.get<CarouselImage[]>('assets/images.json');
  }
}
