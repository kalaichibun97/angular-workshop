import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'pages/todo-list',
    pathMatch: 'full',
  },
  {
    path: 'pages',
    loadComponent: () => import('./pages/pages.component').then((m) => m.PagesComponent),
    children: [
      {
        path: '',
        redirectTo: 'todo-list',
        pathMatch: 'full',
      },
      {
        path: 'todo-list',
        loadComponent: () => import('./pages/todo-list/todo-list.component').then((m) => m.TodoListComponent),
      },
      {
        path: 'statistics',
        loadComponent: () => import('./pages/statistics/statistics.component').then((m) => m.StatisticsComponent),
      },
      {
        path: 'demo',
        loadComponent: () => import('./pages/demo/demo.component').then((m) => m.DemoComponent),
      },
    ],
  },
  {
    path: 'home',
    loadComponent: () => import('./home/home').then((m) => m.Home),
  },
  {
    path: '**',
    redirectTo: 'pages/todo-list',
  },
];
