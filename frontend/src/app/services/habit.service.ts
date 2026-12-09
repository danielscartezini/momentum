import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { HabitModel } from '../models/habit.model';

// A Service manda as requisições e recebe as respostas do backend, utilizando o HttpClient do Angular (configurado no 'app.config.ts').
@Injectable({ providedIn: 'root' }) // nao entendi o que faz mas deixa ai
export class HabitService  {
    private client = inject(HttpClient);    // HttpClient faz as requisições nativas do Angular (GET, POST, DELETE) para o backend.
    private apiUrl = 'http://localhost:8080/api/habits';

    // simulacao de dados
    habits = signal<HabitModel[]>([
    {
      id: 1,
      habitName: 'Leitura Diária',
      habitDescription: 'Ler 20 páginas de um livro de não-ficção',
      color: '#818cf8',
      frequency: 'Todos os dias',
      completedDates: ['2026-11-16', '2026-11-17', '2026-11-19', '2026-11-20']
    },
    {
      id: 2,
      habitName: 'Beber 2L de Água',
      habitDescription: '8 copos ao longo do dia para hidratação plena',
      color: '#34d399',
      frequency: 'Todos os dias',
      completedDates: ['2026-11-16', '2026-11-17', '2026-11-18', '2026-11-19', '2026-11-20']
    },
    {
      id: 3,
      habitName: 'Meditação Matinal',
      habitDescription: '15 minutos de respiração e mindfulness ao acordar',
      color: '#fbbf24',
      frequency: 'Todos os dias',
      completedDates: ['2026-11-16', '2026-11-17', '2026-11-18', '2026-11-19', '2026-11-20']
    }
  ]);

  // Marca ou desmarca um dia concluído no hábito
  toggleDay(habitId: number, dateIso: string) {
    this.habits.update(list =>
      list.map(habit => {
        if (habit.id !== habitId) return habit;

        const alreadyCompleted = habit.completedDates.includes(dateIso);
        const updatedDates = alreadyCompleted
          ? habit.completedDates.filter(d => d !== dateIso)
          : [...habit.completedDates, dateIso];

        return { ...habit, completedDates: updatedDates };
      })
    );
  }

  // Adiciona um novo hábito na lista em memória (usaremos no Modal)
  addHabit(newHabit: HabitModel) {
    const habitWithId: HabitModel = {
      ...newHabit,
      id: Date.now(),
      completedDates: newHabit.completedDates || []
    };
    this.habits.update(list => [...list, habitWithId]);
  }

/*
    getHabits() {         // retorna uma lista de habitos
        return this.client.get<HabitModel[]>(this.apiUrl); // == curl GET http://localhost:8080/api/habits
    }

    createHabit(habit: HabitModel) {
        return this.client.post(this.apiUrl, habit); // == curl POST http://localhost:8080/api/habits -Body '{id: x, habitName: y, habitDescription: z}'
    }

    deleteHabit(habit: HabitModel) {
		    return this.client.delete(`${this.apiUrl}/${habit.id}`); // == curl DELETE http://localhost:8080/api/habits/{id}
    }
}
*/
}