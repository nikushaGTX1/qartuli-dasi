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

const site = 'ქართული დასი';

const routes: Routes = [
  { path: '', component: Home, title: site },
  { path: 'about', component: About, title: `ჩვენს შესახებ — ${site}` },
  { path: 'program', component: ProgramPage, title: `პროგრამა — ${site}` },
  { path: 'news', component: NewsList, title: `სიახლეები — ${site}` },
  { path: 'news/:id', component: NewsDetail, title: `სიახლე — ${site}` },
  { path: 'team', component: Team, title: `გუნდი — ${site}` },
  { path: 'regions', component: Regions, title: `რეგიონები — ${site}` },
  { path: 'contact', component: Contact, title: `კონტაქტი — ${site}` },
  { path: 'join', component: Join, title: `გაწევრიანება — ${site}` },
  { path: '**', component: NotFound, title: `გვერდი ვერ მოიძებნა — ${site}` },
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
