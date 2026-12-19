import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { authInterceptor } from './admin/core/auth.interceptor';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { TitleStrategy } from '@angular/router';
import { I18nTitleStrategy } from './core/i18n/title-strategy';
import { LangSwitch } from './shared/lang-switch/lang-switch';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';

// Layout
import { Header } from './layout/header/header';
import { Footer } from './layout/footer/footer';
import { TabBar } from './layout/tab-bar/tab-bar';

// Shared
import { PageHeader } from './shared/page-header/page-header';
import { NewsCard } from './shared/news-card/news-card';
import { SocialLinks } from './shared/social-links/social-links';

// Home sections
import { Home } from './pages/home/home';
import { Hero } from './pages/home/hero/hero';
import { QuickLinks } from './pages/home/quick-links/quick-links';
import { News } from './pages/home/news/news';
import { Program } from './pages/home/program/program';
import { History } from './pages/home/history/history';
import { Leader } from './pages/home/leader/leader';
import { JoinForm } from './pages/home/join-form/join-form';

// Pages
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
import { ArchiveTeaser } from './pages/home/archive-teaser/archive-teaser';

@NgModule({
  declarations: [
    App,
    Header,
    Footer,
    TabBar,
    PageHeader,
    NewsCard,
    SocialLinks,
    LangSwitch,
    Home,
    Hero,
    QuickLinks,
    News,
    Program,
    History,
    Leader,
    JoinForm,
    About,
    ProgramPage,
    NewsList,
    NewsDetail,
    Team,
    Regions,
    Contact,
    Join,
    NotFound,
    Archive,
    ArchiveTeaser,
  ],
  imports: [BrowserModule, AppRoutingModule, ReactiveFormsModule],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withFetch(), withInterceptors([authInterceptor])),
    { provide: TitleStrategy, useClass: I18nTitleStrategy },
  ],
  bootstrap: [App],
})
export class AppModule {}
