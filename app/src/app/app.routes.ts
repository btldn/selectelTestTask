import { Routes } from '@angular/router';
import { WelcomePage } from './pages/welcome-page/welcome-page';
import { MenuPage } from './pages/menu-page/menu-page';

export const routes: Routes = [
  { path: '', component: WelcomePage },
  { path: 'menu', component: MenuPage },
];
