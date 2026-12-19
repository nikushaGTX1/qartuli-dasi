import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { Account } from './account/account';
import { AdminRoutingModule } from './admin-routing-module';
import { Audit } from './audit/audit';
import { Dashboard } from './dashboard/dashboard';
import { Inbox } from './inbox/inbox';
import { Login } from './login/login';
import { NewsEdit } from './news/news-edit';
import { NewsList } from './news/news-list';
import { Photos } from './photos/photos';
import { Regions } from './regions/regions';
import { Settings } from './settings/settings';
import { ImageField } from './shared/image-field/image-field';
import { LocField } from './shared/loc-field/loc-field';
import { Shell } from './shell/shell';
import { Team } from './team/team';
import { Texts } from './texts/texts';
import { Users } from './users/users';
import { Videos } from './videos/videos';

/** The admin panel at /admin — loaded only when someone opens it. */
@NgModule({
  declarations: [
    Shell,
    Login,
    Dashboard,
    NewsList,
    NewsEdit,
    Videos,
    Photos,
    Team,
    Regions,
    Texts,
    Settings,
    Inbox,
    Users,
    Audit,
    Account,
    LocField,
    ImageField,
  ],
  imports: [CommonModule, ReactiveFormsModule, AdminRoutingModule],
})
export class AdminModule {}
