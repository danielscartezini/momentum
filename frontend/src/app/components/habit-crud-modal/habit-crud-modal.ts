import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HabitModel } from '../../models/habit.model';
import { HabitService } from '../../services/habit.service';

@Component({
  selector: 'app-habit-crud-modal',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './habit-crud-modal.html',
  styleUrl: './habit-crud-modal.css'
})
export class HabitCrudModal implements OnInit {
  private habitService = inject(HabitService);
  errorMessage = this.habitService.errorMessage;

  @Input() habitToEdit: HabitModel | null = null;
  @Output() closeModal = new EventEmitter<void>();

  frequencies: HabitModel['frequency'][] = [
    'Todos os dias',
    'Dias úteis',
    'Finais de semana',
    'Personalizado'
  ];

  colors = [
    { name: 'Roxo Índigo', hex: '#818cf8' },
    { name: 'Verde Menta', hex: '#34d399' },
    { name: 'Âmbar Solar', hex: '#fbbf24' },
    { name: 'Coral Vivo', hex: '#f87171' },
    { name: 'Azul Céu', hex: '#60a5fa' },
    { name: 'Rosa Néon', hex: '#f472b6' },
    { name: 'Esmeralda', hex: '#6ee7b7' }
  ];

  formData: HabitModel = {
    habitName: '',
    habitDescription: '',
    color: '#818cf8',
    frequency: 'Todos os dias',
    reminderTime: '07:30',
    reminderActive: true,
    completedDates: []
  };

  ngOnInit(): void {
    if (this.habitToEdit) {
      this.formData = { ...this.habitToEdit };
    }
  }

  get selectedColorName(): string {
    return this.colors.find(c => c.hex === this.formData.color)?.name || 'Personalizada';
  }

  save() {
    if (!this.formData.habitName.trim()) return;
    this.habitService.clearError();

    if (this.habitToEdit && this.habitToEdit.id) {
      this.habitService.updateHabit({ ...this.formData, id: this.habitToEdit.id })
        .subscribe({ next: () => this.closeModal.emit(), error: () => undefined });
    } else {
      this.habitService.createHabit(this.formData)
        .subscribe({ next: () => this.closeModal.emit(), error: () => undefined });
    }
  }
}