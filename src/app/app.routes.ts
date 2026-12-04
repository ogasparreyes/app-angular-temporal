import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'dashboard',
        loadComponent: () => import('./dashboard-web/pages/dashboard-page/dashboard-page'),
        children: [
            {
                path: 'workflows',
                loadComponent: () => import('./dashboard-web/pages/panel-workflow/panel-workflow')
            },
            {
                path: 'schedules',
                loadComponent: () => import('./dashboard-web/pages/panel-schedules/panel-schedules')
            }
        ]
    },
    {
        path: '**',
        redirectTo: 'dashboard'
    }
];
