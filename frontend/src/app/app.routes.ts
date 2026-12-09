import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { HabitDetail } from './components/habit-detail/habit-detail';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'habitos/:id', component: HabitDetail },
  { path: '**', redirectTo: '' }
];