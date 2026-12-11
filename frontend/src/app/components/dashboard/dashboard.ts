import { isPlatformBrowser } from '@angular/common';
import { Component, computed, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HabitService } from '../../services/habit.service';
import { HabitModel } from '../../models/habit.model';

interface WeekDay {
  label: string;   // 'Seg', 'Ter'...
  dayNum: string;  // '16', '17'...
  isoDate: string; // '2026-11-16'
  isFuture: boolean;
  date: Date;
}

type DashboardPeriod = 'week' | 'month';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  habitService = inject(HabitService);
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly today = this.startOfDay(new Date());
  habits = this.habitService.habits;
  selectedPeriod = signal<DashboardPeriod>('week');
  weekdayLabels = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

  weekDays = this.generateCurrentWeek();

  calendarDays = computed<Array<WeekDay | null>>(() => {
    if (this.selectedPeriod() === 'week') return this.weekDays;

    const monthDays = this.generateCurrentMonth();
    const firstDayOffset = (monthDays[0].date.getDay() + 6) % 7;
    return [...Array.from({ length: firstDayOffset }, () => null), ...monthDays];
  });

  periodTitle = computed(() => {
    if (this.selectedPeriod() === 'month') {
      const month = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(this.today);
      return month.charAt(0).toLocaleUpperCase('pt-BR') + month.slice(1);
    }

    const firstDay = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short' }).format(this.weekDays[0].date);
    const lastDay = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short' }).format(this.weekDays[6].date);
    return `${firstDay} – ${lastDay} ${this.today.getFullYear()}`;
  });

  activeCount = computed(() => this.habits().length);

  completedTodayCount = computed(() => {
    const todayIso = this.toIsoDate(this.today);
    return this.habits().filter(h => h.completedDates.includes(todayIso)).length;
  });

  periodStats = computed(() => {
    const habits = this.habits();
    const days = this.selectedPeriod() === 'week' ? this.weekDays : this.generateCurrentMonth();
    const elapsedDays = days.filter(day => !day.isFuture);
    let completed = 0;
    let planned = 0;

    for (const habit of habits) {
      for (const day of elapsedDays) {
        if (!this.isScheduledDay(habit, day.date)) continue;
        planned++;
        if (habit.completedDates.includes(day.isoDate)) completed++;
      }
    }

    return {
      completed,
      planned,
      percentage: planned === 0 ? 0 : Math.round((completed / planned) * 100)
    };
  });

  bestStreak = computed(() => {
    let best = { days: 0, habitName: '' };

    for (const habit of this.habits()) {
      const dates = [...new Set(habit.completedDates)]
        .filter(date => /^\d{4}-\d{2}-\d{2}$/.test(date))
        .sort();
      let streak = 0;
      let previousDate: number | undefined;

      for (const date of dates) {
        const currentDate = Date.parse(`${date}T00:00:00Z`);
        streak = previousDate !== undefined && currentDate - previousDate === 86_400_000
          ? streak + 1
          : 1;
        previousDate = currentDate;

        if (streak > best.days) {
          best = { days: streak, habitName: habit.habitName };
        }
      }
    }

    return best;
  });

  ngOnInit(): void {
    if (this.isBrowser) {
      this.habitService.loadHabits();
    }
  }

  selectPeriod(period: DashboardPeriod): void {
    this.selectedPeriod.set(period);
  }

  isCompleted(habit: HabitModel, isoDate: string): boolean {
    return habit.completedDates.includes(isoDate);
  }

  private generateCurrentMonth(): WeekDay[] {
    const year = this.today.getFullYear();
    const month = this.today.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    return Array.from({ length: daysInMonth }, (_, index) => {
      const date = new Date(year, month, index + 1);
      return this.toWeekDay(date);
    });
  }

  toggleDay(habitId: number | undefined, isoDate: string, isFuture: boolean) {
    if (!habitId || isFuture) return;
    this.habitService.toggleDay(habitId, isoDate).subscribe({ error: () => undefined });
  }

  deleteHabit(habitId: number | undefined) {
    if (!habitId) return;
    this.habitService.deleteHabit(habitId).subscribe({ error: () => undefined });
  }

  private generateCurrentWeek(): WeekDay[] {
    const dayOfWeek = this.today.getDay();
    const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    const monday = new Date(this.today);
    monday.setDate(this.today.getDate() + diffToMonday);

    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(monday);
      date.setDate(monday.getDate() + index);
      return this.toWeekDay(date);
    });
  }

  private toWeekDay(date: Date): WeekDay {
    const labels = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    return {
      label: labels[date.getDay()],
      dayNum: String(date.getDate()).padStart(2, '0'),
      isoDate: this.toIsoDate(date),
      isFuture: date > this.today,
      date
    };
  }

  private isScheduledDay(habit: HabitModel, date: Date): boolean {
    if (habit.frequency === 'Dias úteis') return date.getDay() >= 1 && date.getDay() <= 5;
    if (habit.frequency === 'Finais de semana') return date.getDay() === 0 || date.getDay() === 6;
    return true;
  }

  private startOfDay(date: Date): Date {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }

  private toIsoDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}