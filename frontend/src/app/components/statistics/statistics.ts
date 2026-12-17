import { isPlatformBrowser } from '@angular/common';
import { Component, computed, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { HabitModel } from '../../models/habit.model';
import { HabitService } from '../../services/habit.service';
import { buildAnnualHeatmap, toIsoDate } from '../../utils/annual-heatmap';

@Component({
  selector: 'app-statistics',
  standalone: true,
  templateUrl: './statistics.html',
  styleUrl: './statistics.css'
})
export class Statistics implements OnInit {
  readonly habitService = inject(HabitService);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly today = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());
  readonly year = this.today.getFullYear();
  habits = this.habitService.habits;
  dailyCompletions = computed(() => {
    const counts = new Map<string, number>();
    const todayIso = toIsoDate(this.today);
    for (const habit of this.habits()) {
      for (const date of new Set(habit.completedDates)) {
        if (!date.startsWith(`${this.year}-`) || date > todayIso) continue;
        counts.set(date, (counts.get(date) ?? 0) + 1);
      }
    }
    return counts;
  });
  heatmapWeeks = computed(() => buildAnnualHeatmap(
    this.dailyCompletions(),
    this.habits().length,
    this.today
  ));
  completedThisWeek = computed(() => {
    const dates = new Set(this.weekDates());
    return this.habits().reduce(
      (total, habit) => total + habit.completedDates.filter(date => dates.has(date)).length,
      0
    );
  });
  totalCompletions = computed(() =>
    this.habits().reduce((total, habit) => total + habit.completedDates.length, 0)
  );
  weeklyConsistency = computed(() => {
    const planned = this.habits().reduce((total, habit) => total + this.plannedDays(habit), 0);
    return planned ? Math.round((this.completedThisWeek() / planned) * 100) : 0;
  });
  bestHabit = computed(() => this.habits().reduce<HabitModel | undefined>(
    (best, habit) => !best || habit.completedDates.length > best.completedDates.length ? habit : best,
    undefined
  ));
  habitStats = computed(() => this.habits().map(habit => ({
    habit,
    completions: habit.completedDates.length,
    thisWeek: habit.completedDates.filter(date => this.weekDates().includes(date)).length
  })));

  ngOnInit(): void {
    if (this.isBrowser && this.habits().length === 0) {
      this.habitService.loadHabits();
    }
  }

  private weekDates(): string[] {
    const today = new Date();
    const monday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(monday);
      date.setDate(monday.getDate() + index);
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    }).filter(date => date <= this.toIsoDate(today));
  }

  private plannedDays(habit: HabitModel): number {
    return this.weekDates().filter(date => {
      const day = new Date(`${date}T12:00:00`).getDay();
      if (habit.frequency === 'Dias úteis') return day >= 1 && day <= 5;
      if (habit.frequency === 'Finais de semana') return day === 0 || day === 6;
      return true;
    }).length;
  }

  private toIsoDate(date: Date): string {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }
}
