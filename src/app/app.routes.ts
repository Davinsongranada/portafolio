import { Routes } from '@angular/router';
import { HomePage } from './core/pages/home-page/home-page.component';
import { navbar } from './core/components/navbar/navbar.component';
export const routes: Routes = [
    {
        path: '',
        component: HomePage,
        children: [
            
        ]
    },
    {
        path: 'proyectos',
        loadComponent() {
            return import('./core/components/proyectos/proyectos').then(m => m.Proyectos);
        },
    },
    {
        path: 'experiencia',
        loadComponent: () => import('./core/components/experiencia/experiencia').then(m => m.Experiencia)
    },
    {
        path: 'sobre-mi',
        loadComponent: () => import('./core/components/sobre mi/sobre mi').then(m => m.SobreMi)
    },
    {
        path: 'navbar',
        component: navbar
    },
];
