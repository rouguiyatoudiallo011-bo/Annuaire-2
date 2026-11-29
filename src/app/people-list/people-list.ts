import { Component, effect, inject, signal } from '@angular/core';
import { PeopleApi } from '../services/people-api';
import { PersonCart } from '../person-cart/person-cart';
import { RouterLink } from '@angular/router';
import { Person } from '../models/models';
@Component({
  imports: [PersonCart],
  selector: 'app-people-list',
  styleUrl: './people-list.css',
  templateUrl: './people-list.html',
})
export class PeopleList {

  service = inject(PeopleApi);

  peopleService = this.service.people;

  people = signal<Person[]>([]);

  numberPage = signal<number>(1);

  search = signal('');

  constructor() {

    effect(() => this.people.set(this.peopleService().slice(0, 10)));
    effect(() => this.searchPerson());
  }

  searchPerson()  {
    const recherche = this.search().trim().toLowerCase();

    if (!recherche) {
      this.people();
    }

   const resultname =  this.peopleService().filter((person)=> 
     
        `${person.name.first} ${person.name.last}`.toLowerCase().includes(recherche));

   this.people.set(resultname);
    
  }




  loadPagePrevious(): void {
    if (this.numberPage() === 2) {
      this.numberPage.set(1);
      this.people.set(this.peopleService().slice(0, 10));
    }

    else if (this.numberPage() === 3) {
      this.numberPage.set(2);
      this.people.set(this.peopleService().slice(10, 20));
    }
  }

  loadPageTwo(): void {
    this.numberPage.set(2);
    this.people.set(this.peopleService().slice(10, 20));
  }

  loadPageTree(): void {
    this.numberPage.set(3);
    this.people.set(this.peopleService().slice(20, 30));
  }
}
