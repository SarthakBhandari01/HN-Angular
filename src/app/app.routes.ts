import { Routes } from '@angular/router';
import { Stories } from './stories/stories';
import { ItemComments } from './item-comments/item-comments';

export const routes: Routes = [
  { path: '', redirectTo: 'news/1', pathMatch: 'full' },
  { path: 'news/:page', component: Stories, data: { storiesType: 'news' } },
  { path: 'newest/:page', component: Stories, data: { storiesType: 'newest' } },
  { path: 'show/:page', component: Stories, data: { storiesType: 'show' } },
  { path: 'ask/:page', component: Stories, data: { storiesType: 'ask' } },
  { path: 'jobs/:page', component: Stories, data: { storiesType: 'jobs' } },
  { path: 'item/:id', component: ItemComments },
];
