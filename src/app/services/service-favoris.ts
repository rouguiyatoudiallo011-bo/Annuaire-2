import { Service, signal } from '@angular/core';
import { Person } from '../models/models';

@Service()
export class ServiceFavoris {

peoplefavoris= signal<Person[]>([]);

countFavoris = signal<number>(0);

addfavoris(person: Person): void {
  this.peoplefavoris.update(favoris => [...favoris, person]);
  this.countFavoris.set(this.peoplefavoris().length);
}

deletefavoris(person: Person): void {
  this.peoplefavoris.update(favoris =>
    favoris.filter(p => p.login.uuid !== person.login.uuid)
  );

  this.countFavoris.set(this.peoplefavoris().length);
}

}
