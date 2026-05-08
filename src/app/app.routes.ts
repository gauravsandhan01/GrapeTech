import { Routes } from '@angular/router';
import { About } from './pages/about/about';
import { Community } from './pages/community/community';
import { Home } from './pages/home/home';
import { Dashboard } from './pages/dashboard/dashboard';
import { CropGuide } from './pages/crop-guide/crop-guide';
import { Weather } from './pages/weather/weather';
import { Diseases } from './pages/diseases/diseases';
import { FertilizerPlanner } from './pages/fertilizer-planner/fertilizer-planner';
import { MarketPrices } from './pages/market-prices/market-prices';
import { Contact } from './pages/contact/contact';
import { Login } from './pages/login/login';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'home', component: Home },
  { path: 'dashboard', component: Dashboard },
  { path: 'crop-guide', component: CropGuide },
  { path: 'weather', component: Weather },
  { path: 'diseases', component: Diseases },
  { path: 'fertilizer', component: FertilizerPlanner },
  { path: 'market', component: MarketPrices },
  { path: 'community', component: Community },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: 'login', component: Login },

  { path: '**', redirectTo: '' }
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }