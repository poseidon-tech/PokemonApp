import { Routes } from '@angular/router';
import { App } from './app';

export const routes: Routes = [
    {path:'register', loadComponent: () => import('./components/register/register').then(m => m.Register)},
    {path:'home', loadComponent: () => import('./components/home/home').then(m => m.Home)},
    {path:"", redirectTo: 'home', pathMatch: 'full'},
];
