import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Heroes } from './heroes/heroes';
import { Nosotros } from './nosotros/nosotros';
import { Registro } from './registro/registro';

export const routes: Routes = [
    {path:"",component:Home},
    {path:"heroes",component:Heroes},
    {path:"nosotros",component:Nosotros},
    {path:"registro",component:Registro},
    {path:"**", component:Home},
];
