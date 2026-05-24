import { Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home.component';

import { SearchComponent } from './pages/search/search.component';

import { ProfileComponent } from './pages/profile/profile.component';

import { ChatComponent } from './pages/chat/chat.component';

export const routes: Routes = [

  {
    path: '',
    component: HomeComponent
  },

  {
    path: 'search',
    component: SearchComponent
  },

  {
    path: 'profile',
    component: ProfileComponent
  },

  {
    path: 'chat/:id',
    component: ChatComponent
  }
];
