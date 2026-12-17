import { isPlatformBrowser } from '@angular/common';
import { Component, computed, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HabitModel } from '../../models/habit.model';
import { HabitService } from '../../services/habit.service';
import { buildAnnualHeatmap } from '../../utils/annual-heatmap';

interface WeekdayStat {
  day: string;
  pct: number | null;
}

interface MonthStat {
  label: string;
  completed: number;
  planned: number;
  percentage: number;
}

const WEEKDAYS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

@Component({
  selector: 'app-habit-detail',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './habit-detail.html',
  styleUrl: './habit-detail.css'
})
export class HabitDetail implements OnInit {
  private readonly route = inject(ActivatedRoute);
  readonly habitService = inject(HabitService);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly routeParams = toSignal(this.route.paramMap, { initialValue: this.route.snapshot.paramMap });
  private readonly today = this.startOfDay(new Date());
  private readonly todayIso = this.toIsoDate(this.today);

  readonly year = this.today.getFullYear();
  readonly habitId = computed(() => {
    const id = Number(this.routeParams().get('id'));
    return Number.isSafeInteger(id) && id > 0 ? id : undefined;
  });
  readonly habit = computed(() => {
    const id = this.habitId();
    return id === undefined ? undefined : this.habitService.habits().find(habit => habit.id === id);
  });
  readonly completedDates = computed(() => {
    const dates = this.habit()?.completedDates ?? [];
    return new Set(dates.filter(date => this.parseDate(date) && date <= this.todayIso));
  });
  readonly observationStart = computed(() => {
    const firstDate = [...this.completedDates()].sort()[0];
    return firstDate ? this.parseDate(firstDate) : undefined;
  });
  readonly observationStartLabel = computed(() => {
    const start = this.observationStart();
    return start ? new Intl.DateTimeFormat('pt-BR').format(start) : '';
  });
  readonly supportsScheduleMetrics = computed(() => this.habit()?.frequency !== 'Personalizado');
  readonly currentStreak = computed(() => {
    const habit = this.habit();
    const start = this.observationStart();
    if (!habit || !start || !this.supportsScheduleMetrics()) return null;

    const completed = this.completedDates();
    const cursor = new Date(this.today);
    if (this.isScheduled(habit, cursor) && !completed.has(this.toIsoDate(cursor))) {
      cursor.setDate(cursor.getDate() - 1);
    }

    let streak = 0;
    while (cursor >= start) {
      if (this.isScheduled(habit, cursor)) {
        if (!completed.has(this.toIsoDate(cursor))) break;
        streak++;
      }
      cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
  });
  readonly bestStreak = computed(() => {
    const habit = this.habit();
    const start = this.observationStart();
    if (!habit || !start || !this.supportsScheduleMetrics()) return null;

    const completed = this.completedDates();
    const cursor = new Date(start);
    let streak = 0;
    let best = 0;
    while (cursor <= this.today) {
      if (this.isScheduled(habit, cursor)) {
        if (completed.has(this.toIsoDate(cursor))) {
          streak++;
          best = Math.max(best, streak);
        } else {
          streak = 0;
        }
      }
      cursor.setDate(cursor.getDate() + 1);
    }
    return best;
  });
  readonly completedThisYear = computed(() =>
    [...this.completedDates()].filter(date => date.startsWith(`${this.year}-`)).length
  );
  readonly successRate = computed(() => {
    const habit = this.habit();
    const start = this.observationStart();
    if (!habit || !start || !this.supportsScheduleMetrics()) return null;

    let planned = 0;
    let completed = 0;
    const cursor = new Date(start);
    const dates = this.completedDates();
    while (cursor <= this.today) {
      if (this.isScheduled(habit, cursor)) {
        planned++;
        if (dates.has(this.toIsoDate(cursor))) completed++;
      }
      cursor.setDate(cursor.getDate() + 1);
    }
    return planned ? Math.round((completed / planned) * 100) : null;
  });
  readonly bestMonth = computed(() => {
    const habit = this.habit();
    const start = this.observationStart();
    if (!habit || !start || !this.supportsScheduleMetrics()) return null;

    const dates = this.completedDates();
    const monthCursor = new Date(start.getFullYear(), start.getMonth(), 1);
    let best: MonthStat | null = null;
    while (monthCursor <= this.today) {
      const monthStart = new Date(monthCursor);
      const monthEnd = new Date(monthCursor.getFullYear(), monthCursor.getMonth() + 1, 0);
      const rangeStart = monthStart < start ? start : monthStart;
      const rangeEnd = monthEnd > this.today ? this.today : monthEnd;
      let planned = 0;
      let completed = 0;

      for (const cursor = new Date(rangeStart); cursor <= rangeEnd; cursor.setDate(cursor.getDate() + 1)) {
        if (!this.isScheduled(habit, cursor)) continue;
        planned++;
        if (dates.has(this.toIsoDate(cursor))) completed++;
      }

      if (planned) {
        const percentage = Math.round((completed / planned) * 100);
        if (!best || percentage > best.percentage) {
          const label = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(monthCursor);
          best = { label: label.charAt(0).toLocaleUpperCase('pt-BR') + label.slice(1), completed, planned, percentage };
        }
      }
      monthCursor.setMonth(monthCursor.getMonth() + 1);
    }
    return best;
  });
  readonly heatmapWeeks = computed(() => buildAnnualHeatmap(
    new Map([...this.completedDates()].map(date => [date, 1])),
    1,
    this.today
  ));
  readonly weekdayStats = computed<WeekdayStat[]>(() => {
    const habit = this.habit();
    const start = this.observationStart();
    if (!habit || !start) return WEEKDAYS.map(day => ({ day, pct: null }));
    if (!this.supportsScheduleMetrics()) return WEEKDAYS.map(day => ({ day, pct: null }));

    const planned = Array(7).fill(0) as number[];
    const completed = Array(7).fill(0) as number[];
    const dates = this.completedDates();
    for (const cursor = new Date(start); cursor <= this.today; cursor.setDate(cursor.getDate() + 1)) {
      if (!this.isScheduled(habit, cursor)) continue;
      const dayIndex = (cursor.getDay() + 6) % 7;
      planned[dayIndex]++;
      if (dates.has(this.toIsoDate(cursor))) completed[dayIndex]++;
    }
    return WEEKDAYS.map((day, index) => ({
      day,
      pct: planned[index] ? Math.round((completed[index] / planned[index]) * 100) : null
    }));
  });

  newNoteText = signal('');

  ngOnInit(): void {
    if (this.isBrowser && this.habitService.habits().length === 0) {
      this.habitService.loadHabits();
    }
  }

  addNote(): void {
    const text = this.newNoteText().trim();
    const currentHabit = this.habit();
    if (!text || !currentHabit) return;

    this.habitService.updateHabit({
      ...currentHabit,
      notes: [{ date: this.todayIso, tag: 'Foco Alto', content: text }, ...(currentHabit.notes ?? [])]
    }).subscribe({
      next: () => this.newNoteText.set(''),
      error: () => undefined
    });
  }

  private isScheduled(habit: HabitModel, date: Date): boolean {
    if (habit.frequency === 'Dias úteis') return date.getDay() >= 1 && date.getDay() <= 5;
    if (habit.frequency === 'Finais de semana') return date.getDay() === 0 || date.getDay() === 6;
    return habit.frequency === 'Todos os dias';
  }

  private parseDate(value: string): Date | undefined {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
    const [year, month, day] = value.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
      ? date
      : undefined;
  }

  private startOfDay(date: Date): Date {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }

  private toIsoDate(date: Date): string {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }
}
