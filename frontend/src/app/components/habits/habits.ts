import { isPlatformBrowser } from '@angular/common';
import { Component, computed, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { HabitService } from '../../services/habit.service';

@Component({
  selector: 'app-habits',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './habits.html',
  styleUrl: './habits.css'
})
export class Habits implements OnInit {
  readonly habitService = inject(HabitService);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  searchQuery = signal('');
  habits = this.habitService.habits;
  filteredHabits = computed(() => {
    const query = this.searchQuery().trim().toLocaleLowerCase('pt-BR');
    return this.habits().filter(habit =>
      `${habit.habitName} ${habit.habitDescription}`.toLocaleLowerCase('pt-BR').includes(query)
    );
  });

  ngOnInit(): void {
    if (this.isBrowser && this.habits().length === 0) {
      this.habitService.loadHabits();
    }
  }
}
