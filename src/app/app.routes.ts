import { Routes } from '@angular/router';
import { AccueilComponent } from './pages/accueil/accueil.component';
import { ProjetDetailComponent } from './pages/projet-detail/projet-detail.component';
import { AppComponent } from './app.component';

export const routes: Routes = [
    { path: '', component: AccueilComponent },
    { path: 'projet/:id', component: ProjetDetailComponent },
    { path: '**', redirectTo: '' }
];
