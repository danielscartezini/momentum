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
    { name: 'Azul sereno', hex: '#6b9eff' },
    { name: 'Verde menta', hex: '#4edea3' },
    { name: 'Âmbar dourado', hex: '#f6c958' },
    { name: 'Coral', hex: '#ff756b' }
  ];

  formData: HabitModel = {
    habitName: '',
    habitDescription: '',
    color: '#6b9eff',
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