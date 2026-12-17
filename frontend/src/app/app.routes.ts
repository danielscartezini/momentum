import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { Habits } from './components/habits/habits';
import { HabitDetail } from './components/habit-detail/habit-detail';
import { Settings } from './components/settings/settings';
import { Statistics } from './components/statistics/statistics';

export const routes: Routes = [
  { path: '', component: Dashboard, pathMatch: 'full' },
  { path: 'habitos', component: Habits, pathMatch: 'full' },
  { path: 'estatisticas', component: Statistics },
  { path: 'configuracoes', component: Settings },
  { path: 'habitos/:id', component: HabitDetail },
  { path: '**', redirectTo: '' }
];