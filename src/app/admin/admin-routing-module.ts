import { NgModule } from '@angular/core';
import { CanDeactivateFn, RouterModule, Routes } from '@angular/router';
import { Account } from './account/account';
import { Audit } from './audit/audit';
import { authGuard, guestGuard, superAdminGuard } from './core/auth.guard';
import { Dashboard } from './dashboard/dashboard';
import { Inbox } from './inbox/inbox';
import { Login } from './login/login';
import { NewsEdit } from './news/news-edit';
import { NewsList } from './news/news-list';
import { Photos } from './photos/photos';
import { Regions } from './regions/regions';
import { Settings } from './settings/settings';
import { Shell } from './shell/shell';
import { Team } from './team/team';
import { Texts } from './texts/texts';
import { Users } from './users/users';
import { Videos } from './videos/videos';

/** Asks before leaving a page with unsaved changes. */
const unsaved: CanDeactivateFn<{ canLeave(): boolean }> = (page) => page.canLeave();

const routes: Routes = [
  { path: 'login', component: Login, canActivate: [guestGuard], data: { adminTitle: 'შესვლა' } },
  {
    path: '',
    component: Shell,
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    children: [
      { path: '', component: Dashboard, data: { adminTitle: 'მიმოხილვა' } },
      { path: 'news', component: NewsList, data: { adminTitle: 'სიახლეები' } },
      { path: 'news/:id', component: NewsEdit, canDeactivate: [unsaved], data: { adminTitle: 'სიახლე' } },
      { path: 'videos', component: Videos, canDeactivate: [unsaved], data: { adminTitle: 'ვიდეო არქივი' } },
      { path: 'photos', component: Photos, canDeactivate: [unsaved], data: { adminTitle: 'ფოტოები' } },
      { path: 'team', component: Team, canDeactivate: [unsaved], data: { adminTitle: 'გუნდი' } },
      { path: 'regions', component: Regions, canDeactivate: [unsaved], data: { adminTitle: 'რეგიონები' } },
      { path: 'texts', component: Texts, canDeactivate: [unsaved], data: { adminTitle: 'საიტის ტექსტები' } },
      { path: 'settings', component: Settings, canDeactivate: [unsaved], data: { adminTitle: 'კონტაქტი' } },
      { path: 'inbox', component: Inbox, data: { adminTitle: 'განაცხადები' } },
      { path: 'users', component: Users, canActivate: [superAdminGuard], data: { adminTitle: 'ადმინისტრატორები' } },
      { path: 'audit', component: Audit, canActivate: [superAdminGuard], data: { adminTitle: 'ისტორია' } },
      { path: 'account', component: Account, data: { adminTitle: 'ჩემი ანგარიში' } },
      { path: '**', redirectTo: '' },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}
