import { Routes } from '@angular/router';
import { CarrosList } from './components/carros-list/carros-list';
import { Dashboard } from './components/dashboard/dashboard';
import { Home } from './components/home/home';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'carros', component: CarrosList },
  { path: 'dashboard', component: Dashboard },
];