import { Routes } from '@angular/router';
import { HistoryComponent } from './timesheet-pages/history/history.component';
import { HomeComponent } from './timesheet-pages/home/home.component';

export const routes: Routes = [
    {
        path: '',
        component: HomeComponent,
        pathMatch: 'full'
    },
    {
        path: 'history',
        component: HistoryComponent
    },
    {
        path: '*',
        redirectTo: ''
    }
];
