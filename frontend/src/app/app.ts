import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { HabitCrudModal } from './components/habit-crud-modal/habit-crud-modal';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive ,HabitCrudModal],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Controla se o modal de criar/editar hábito está aberto
  isModalOpen = signal(false);

  openCreateModal() {
    this.isModalOpen.set(true);
  }
}