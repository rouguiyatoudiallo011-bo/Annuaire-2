import { Component, inject } from '@angular/core';
import { ServiceFavoris } from '../services/service-favoris';


@Component({
  imports: [],
  selector: 'app-favoris',
  styleUrl: './favoris.css',
  templateUrl: './favoris.html',
})
export class Favoris {
  service = inject(ServiceFavoris);
  peopleFavoris = this.service.peoplefavoris;
}
