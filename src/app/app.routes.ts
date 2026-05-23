import { Routes } from '@angular/router';

import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { ListComponent } from './features/photographers/list/list.component';
import { ProfilePageComponent } from './features/profile/profile-page/profile-page.component';

export const routes: Routes = [

  {
    path: '',
    component: ListComponent
  },

  {
    path: 'login',
    component: LoginComponent
  },

  {
    path: 'register',
    component: RegisterComponent
  },

  {
    path: 'profile',
    component: ProfilePageComponent
  }
];
