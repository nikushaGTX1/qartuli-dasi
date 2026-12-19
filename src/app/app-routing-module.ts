import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { ProgramPage } from './pages/program-page/program-page';
import { NewsList } from './pages/news-list/news-list';
import { NewsDetail } from './pages/news-detail/news-detail';
import { Team } from './pages/team/team';
import { Regions } from './pages/regions/regions';
import { Contact } from './pages/contact/contact';
import { Join } from './pages/join/join';
import { NotFound } from './pages/not-found/not-found';
import { Archive } from './pages/archive/archive';

const routes: Routes = [
  { path: '', component: Home, data: { titleKey: 'home' } },
  { path: 'about', component: About, data: { titleKey: 'about' } },
  { path: 'program', component: ProgramPage, data: { titleKey: 'program' } },
  { path: 'news', component: NewsList, data: { titleKey: 'news' } },
  { path: 'news/:id', component: NewsDetail, data: { titleKey: 'newsItem' } },
  { path: 'archive', component: Archive, data: { titleKey: 'archive' } },
  { path: 'team', component: Team, data: { titleKey: 'team' } },
  { path: 'regions', component: Regions, data: { titleKey: 'regions' } },
  { path: 'contact', component: Contact, data: { titleKey: 'contact' } },
  { path: 'join', component: Join, data: { titleKey: 'join' } },
  { path: 'admin', loadChildren: () => import('./admin/admin-module').then((m) => m.AdminModule) },
  { path: '**', component: NotFound, data: { titleKey: 'notFound' } },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      anchorScrolling: 'enabled',
      scrollPositionRestoration: 'enabled',
      bindToComponentInputs: true,
    }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
