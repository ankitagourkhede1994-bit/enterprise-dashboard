import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Dashboard } from './features/dashboard/dashboard';
import { Users } from './features/users/users';

export const routes: Routes = [

  {
    path: '',
    component: Layout,
    children: [

      { path: 'dashboard', component: Dashboard },

      { path: 'users', component: Users },

      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }

    ]
  }

];