import { Routes } from '@angular/router';

import { Home } from './UI/home/home';
import { About } from './UI/about/about';
import { Contactus } from './UI/contactus/contactus';
import { Cloud } from './UI/cloud/cloud';
import { Cyber } from './UI/cyber/cyber';
import { Data } from './UI/data/data';
import { Devops } from './UI/devops/devops';
import { Singleview } from './UI/singleview/singleview';

export const routes: Routes = [
  { path: '', component: Home },              // ✅ DEFAULT ROUTE
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'contact', component: Contactus },  // ✅ renamed
  { path: 'cloud', component: Cloud },
  { path: 'cyber', component: Cyber },
  { path: 'data', component: Data },
  { path: 'devops', component: Devops },
  { path: 'singleview/:titleid', component: Singleview },

  { path: '**', redirectTo: '' }               // ✅ safety
];
