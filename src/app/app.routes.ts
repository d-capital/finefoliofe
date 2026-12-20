import { ActivatedRouteSnapshot, CanActivate, Routes } from '@angular/router';
import { ArticleComponent } from './components/article/article.component';
import { LandingComponent } from './pages/landing/landing.component';
import { PeterLynchLandingComponent } from './pages/peter-lynch-landing/peter-lynch-landing.component';
import { DcfLandingComponent } from './pages/dcf-landing/dcf-landing.component';
import { ExchangeComponent } from './components/exchange/exchange.component';
import { MacrodataComponent } from './pages/macrodata/macrodata.component';
import { ValuateComponent } from './components/valuate/valuate.component';
import { AboutComponent } from './pages/about/about.component';
import { ArticlelistComponent } from './components/articlelist/articlelist.component';
import { Injectable } from '@angular/core';
import { LanguageRedirectComponent } from './components/laguage-redirect/laguage-redirect.component';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { CookiePolicyComponent } from './pages/cookie-policy/cookie-policy.component';
import { tickerGuard } from './guards/ticker.guard';

@Injectable({ providedIn: 'root' })
export class LanguageGuard implements CanActivate {
  supportedLangs = ['en', 'fr', 'de', 'ru', 'es'];

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const lang = route.paramMap.get('lang');
    return this.supportedLangs.includes(lang ?? '');
  }
}

export const routes: Routes = [
  // Russian routes under /ru
  {
    path: 'ru',
    component: MainLayoutComponent,
    children: [
      { path: '', component: LandingComponent },
      { path: 'peter-lynch-stock-valuation', component: PeterLynchLandingComponent },
      { path: 'dcf-valuation-calculator', component: DcfLandingComponent },
      { path: 'cookie-policy', component: CookiePolicyComponent },
      { path: 'valuation', redirectTo: 'peter-lynch-stock-valuation', pathMatch: 'full' },
      {
        path: 'stocks/:exchange-ticker/peter-lynch-fair-value-calculator',
        component: ValuateComponent,
        canActivate: [tickerGuard]
      },
      {
        path: 'stocks/:exchange-ticker/dcf-calculator',
        component: ValuateComponent,
        canActivate: [tickerGuard],
        data: { valuationTab: 'dcf_valuation' }
      },
      {
        path: 'stocks/:exchange-ticker/overview',
        component: ValuateComponent,
        canActivate: [tickerGuard],
        data: { valuationTab: 'overview' }
      },
      {
        path: 'about', component: AboutComponent
      },
      {
        path:'article/:id',
        component: ArticleComponent
      }
      // ... your other child routes
    ]
  },
  // Spanish routes under /es
  {
    path: 'es',
    component: MainLayoutComponent,
    children: [
      { path: '', component: LandingComponent },
      { path: 'peter-lynch-stock-valuation', component: PeterLynchLandingComponent },
      { path: 'dcf-valuation-calculator', component: DcfLandingComponent },
      { path: 'cookie-policy', component: CookiePolicyComponent },
      { path: 'valuation', redirectTo: 'peter-lynch-stock-valuation', pathMatch: 'full' },
      {
        path: 'stocks/:exchange-ticker/peter-lynch-fair-value-calculator',
        component: ValuateComponent,
        canActivate: [tickerGuard]
      },
      {
        path: 'stocks/:exchange-ticker/dcf-calculator',
        component: ValuateComponent,
        canActivate: [tickerGuard],
        data: { valuationTab: 'dcf_valuation' }
      },
      {
        path: 'stocks/:exchange-ticker/overview',
        component: ValuateComponent,
        canActivate: [tickerGuard],
        data: { valuationTab: 'overview' }
      },
      {
        path: 'about', component: AboutComponent
      },
      {
        path:'article/:id',
        component: ArticleComponent
      }
      // ... your other child routes
    ]
  },
  // English routes at root
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', component: LandingComponent },
      { path: 'peter-lynch-stock-valuation', component: PeterLynchLandingComponent },
      { path: 'dcf-valuation-calculator', component: DcfLandingComponent },
      { path: 'cookie-policy', component: CookiePolicyComponent },
      { path: 'valuation', redirectTo: 'peter-lynch-stock-valuation', pathMatch: 'full' },
      {
        path: 'stocks/:exchange-ticker/peter-lynch-fair-value-calculator',
        component: ValuateComponent,
        canActivate: [tickerGuard]
      },
      {
        path: 'stocks/:exchange-ticker/dcf-calculator',
        component: ValuateComponent,
        canActivate: [tickerGuard],
        data: { valuationTab: 'dcf_valuation' }
      },
      {
        path: 'stocks/:exchange-ticker/overview',
        component: ValuateComponent,
        canActivate: [tickerGuard],
        data: { valuationTab: 'overview' }
      },
      {
        path: 'about', component: AboutComponent
      },
      {
        path:'article/:id',
        component: ArticleComponent
      }
      // ... your other child routes
    ]
  },
  // Redirect unknown paths to root
  { path: '**', redirectTo: '' }
];