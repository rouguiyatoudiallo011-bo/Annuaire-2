import { Component, inject } from '@angular/core';
import { PeopleApi } from '../services/people-api';
import { RouterLink } from '@angular/router';
import { ServiceFavoris } from '../services/service-favoris';


@Component({
  imports: [RouterLink ],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
   
  service = inject(PeopleApi);
  count = this.service.numberPerson;
  serviceFavoris = inject(ServiceFavoris)
  countFavoris = this.serviceFavoris.countFavoris;
  
}
