import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HabitService } from '../../services/habit.service';
import { HabitModel } from '../../models/habit.model';

interface WeekDay {
  label: string;   // 'Seg', 'Ter'...
  dayNum: string;  // '16', '17'...
  isoDate: string; // '2026-11-16'
  isFuture: boolean;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  habitService = inject(HabitService);
  habits = this.habitService.habits;

  // Gera os 7 dias da semana atual (Segunda a Domingo)
  weekDays: WeekDay[] = this.generateCurrentWeek();

  // Métricas calculadas automaticamente a partir da lista de hábitos
  activeCount = computed(() => this.habits().length);

  completedTodayCount = computed(() => {
    const todayIso = new Date().toISOString().split('T')[0];
    return this.habits().filter(h => h.completedDates.includes(todayIso)).length;
  });

  weeklyConsistency = computed(() => {
    const list = this.habits();
    if (list.length === 0) return 0;
    const pastOrTodayDays = this.weekDays.filter(d => !d.isFuture);
    const totalPossible = list.length * pastOrTodayDays.length;
    if (totalPossible === 0) return 0;

    let completed = 0;
    for (const habit of list) {
      for (const day of pastOrTodayDays) {
        if (habit.completedDates.includes(day.isoDate)) completed++;
      }
    }
    return Math.round((completed / totalPossible) * 100);
  });

  isCompleted(habit: HabitModel, isoDate: string): boolean {
    return habit.completedDates.includes(isoDate);
  }

  toggleDay(habitId: number | undefined, isoDate: string, isFuture: boolean) {
    if (!habitId || isFuture) return;
    this.habitService.toggleDay(habitId, isoDate);
  }

  deleteHabit(habitId: number | undefined) {
    if (!habitId) return;
    this.habitService.habits.update(list => list.filter(h => h.id !== habitId));
  }

  private generateCurrentWeek(): WeekDay[] {
    const labels = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Ajusta para segunda-feira da semana atual
    const dayOfWeek = today.getDay(); // 0 (Dom) a 6 (Sáb)
    const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    const monday = new Date(today);
    monday.setDate(today.getDate() + diffToMonday);

    return labels.map((label, index) => {
      const current = new Date(monday);
      current.setDate(monday.getDate() + index);
      const isoDate = current.toISOString().split('T')[0];
      return {
        label,
        dayNum: String(current.getDate()).padStart(2, '0'),
        isoDate,
        isFuture: current > today
      };
    });
  }
}