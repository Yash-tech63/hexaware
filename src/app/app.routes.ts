import { Routes } from '@angular/router';
import { Header } from './header/header';
import { login } from './login/login';
import { Home } from './home/home';
import { Features } from './features/features';
import { Pricing } from './about/pricing';
import { Platform } from './platform/platform';
import { Rapid } from './rapid/rapid';
import { Tennnis } from './tennnis/tennnis';
import { Amaze } from './amaze/amaze';
import { Agent } from './agent/agent';
import { Nav } from './nav/nav';

export const routes: Routes = [
    {
        path: 'nav', component: Nav
    },

    {
        path: '', component: login
    },
    {

        path: 'header', component: Header
    },
    {
        path: 'home', component: Home
    },
    {
        path: 'features', component: Features
    },
    {
        path: 'pricing', component: Pricing
    },
    {
        path: 'platform', component: Platform
    }, {
        path: 'rapid', component: Rapid
    },
    {
        path: 'tennis', component: Tennnis
    },
    {
        path: 'amaze', component: Amaze
    },
    {
        path: 'agent', component: Agent
    }
];
