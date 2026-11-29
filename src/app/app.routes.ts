import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { PeopleList } from './people-list/people-list';
import { PersonDetail } from './person-detail/person-detail';
import { Favoris } from './favoris/favoris';
import { Contact } from './contact/contact';

export const routes: Routes = [
        {
    path: '', component: PeopleList
  },

    {path: 'personnes/:uuid', component: PersonDetail},

    {path: 'annuaire', component: PeopleList },

    {path: 'favoris', component: Favoris},
    {path: 'contact', component: Contact},
];

