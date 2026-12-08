import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Home } from './components/home/home';
import { Registration } from './components/registration/registration';
import { Task } from './components/task/task';
import { Profile } from './components/profile/profile';
import { Logout } from './components/logout/logout';
import { Notfound } from './components/notfound/notfound';
import { Taskform } from './components/taskform/taskform';

export const routes: Routes = [

  { path: 'home', component: Home },

  { path: 'login', component: Login },

  { path: 'registration', component: Registration },

  { path: 'tasks',
    
    children: [
      { 'path': '', component: Task },
      { 'path': 'new', component: Taskform },
      { 'path': 'edit/:id', component: Taskform }
    ]
  },

  { path: 'profile', component: Profile },

  { path: 'logout', component: Logout },

  { path: '', redirectTo: '/home', pathMatch: 'full' },

  { path: '**', component: Notfound }

];
