import { Component, input, inject, signal, effect } from '@angular/core';
import { Person } from '../models/models';
import { ServiceFavoris } from '../services/service-favoris'; 
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-person-cart',
  styleUrl: './person-cart.css',
  templateUrl: './person-cart.html',
})
export class PersonCart {

  serviceFavoris= inject(ServiceFavoris);
  person = input.required<Person>();

 favorites = signal<Set<string>>(new Set());



  toggleFavorite(person: Person) {
  const id = person.login.uuid;

  this.favorites.update(favorites => {
    const updated = new Set(favorites);

    if (updated.has(id)) {
      updated.delete(id);
      this.serviceFavoris.deletefavoris(person);
    } else {
      updated.add(id);
      this.serviceFavoris.addfavoris(person);
    }

    return updated;
  });
}

isFavorite(id: string): boolean {
  return this.favorites().has(id);
}



}
