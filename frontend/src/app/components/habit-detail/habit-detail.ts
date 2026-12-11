import { isPlatformBrowser } from '@angular/common';
import { Component, computed, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HabitService } from '../../services/habit.service';

@Component({
  selector: 'app-habit-detail',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './habit-detail.html',
  styleUrl: './habit-detail.css'
})
export class HabitDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private habitService = inject(HabitService);
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  habitId = Number(this.route.snapshot.paramMap.get('id')) || 1;
  habit = computed(() => this.habitService.habits().find(h => h.id === this.habitId));

  // Gera uma grade simulada de 35 semanas x 7 dias para o Mapa de Calor
  heatmapWeeks = Array.from({ length: 35 }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => {
      const seed = (w * 7 + d + this.habitId) % 5;
      return seed === 0 ? 0 : seed; // 0 = vazio, 1..4 = intensidade
    })
  );

  weekdayStats = [
    { day: 'Seg', pct: 100 },
    { day: 'Ter', pct: 92 },
    { day: 'Qua', pct: 100 },
    { day: 'Qui', pct: 88 },
    { day: 'Sex', pct: 91 },
    { day: 'Sáb', pct: 82 },
    { day: 'Dom', pct: 75 }
  ];

  newNoteText = signal('');

  ngOnInit(): void {
    if (this.isBrowser && this.habitService.habits().length === 0) {
      this.habitService.loadHabits();
    }
  }

  addNote() {
    const text = this.newNoteText().trim();
    if (!text || !this.habit()) return;

    const currentHabit = this.habit();
    if (!currentHabit) return;

    this.habitService.updateHabit({
      ...currentHabit,
      notes: [{ date: new Date().toISOString().slice(0, 10), tag: 'Foco Alto', content: text }, ...(currentHabit.notes ?? [])]
    }).subscribe({
      next: () => this.newNoteText.set(''),
      error: () => undefined
    });
  }
}