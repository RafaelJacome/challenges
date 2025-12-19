import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'week-4',
        loadComponent: () => import('./pages/week4/week4'),
        children: [
            {
                path: 'vehicles',
                loadComponent: () => import('./pages/week4/challenge1/vehicles'),
            },
            {
                path: 'view',
                loadComponent: () => import('./pages/week4/challenge1/view/view'),
            }
        ],
    },
    {
        path: 'week-5',
        loadComponent: () => import('./pages/week5/week5'),
        children: [
            {
                path: 'challenge1',
                loadComponent: () => import('./pages/week5/challenge1/challenge1'),
            },
            {
                path: 'challenge2',
                loadComponent: () => import('./pages/week5/challenge2/challenge2'),
            },
        ],
    },
    {
        path: 'week-6',
        loadComponent: () => import('./pages/week6/week6'),
    }
];
