import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { HabitModel } from '../models/habit.model';

@Injectable({ providedIn: 'root' })
export class HabitService {
  private client = inject(HttpClient);
  private apiUrl = '/api/habits';

  habits = signal<HabitModel[]>([]);
  errorMessage = signal<string | null>(null);

  getHabits(): Observable<HabitModel[]> {
    return this.request(this.client.get<HabitModel[]>(this.apiUrl));
  }

  loadHabits(): void {
    this.getHabits().subscribe({
      next: habits => this.habits.set(habits.map(habit => this.withDefaults(habit))),
      error: () => undefined
    });
  }

  createHabit(habit: HabitModel): Observable<HabitModel> {
    return this.request(this.client.post<HabitModel>(this.apiUrl, habit)).pipe(
      tap(created => this.habits.update(habits => [...habits, this.withDefaults(created)]))
    );
  }

  updateHabit(habit: HabitModel): Observable<HabitModel> {
    if (habit.id === undefined) {
      return throwError(() => new Error('Não é possível atualizar um hábito sem ID.'));
    }

    return this.request(this.client.put<HabitModel>(`${this.apiUrl}/${habit.id}`, habit)).pipe(
      tap(updated => this.habits.update(habits =>
        habits.map(current => current.id === updated.id ? this.withDefaults(updated) : current)
      ))
    );
  }

  deleteHabit(habitId: number): Observable<void> {
    return this.request(this.client.delete<void>(`${this.apiUrl}/${habitId}`)).pipe(
      tap(() => this.habits.update(habits => habits.filter(habit => habit.id !== habitId)))
    );
  }

  toggleDay(habitId: number, dateIso: string): Observable<HabitModel> {
    const habit = this.habits().find(current => current.id === habitId);
    if (!habit) {
      return throwError(() => new Error(`Hábito ${habitId} não encontrado.`));
    }

    const completedDates = habit.completedDates.includes(dateIso)
      ? habit.completedDates.filter(date => date !== dateIso)
      : [...habit.completedDates, dateIso];

    return this.updateHabit({ ...habit, completedDates });
  }

  clearError(): void {
    this.errorMessage.set(null);
  }

  private request<T>(request: Observable<T>): Observable<T> {
    this.clearError();
    return request.pipe(
      catchError((error: unknown) => {
        this.errorMessage.set(this.describeError(error));
        return throwError(() => error);
      })
    );
  }

  private describeError(error: unknown): string {
    if (error instanceof HttpErrorResponse && error.status === 0) {
      return 'Não foi possível conectar ao backend. Verifique se a API está em execução.';
    }

    if (error instanceof HttpErrorResponse) {
      return `A API de hábitos retornou um erro (HTTP ${error.status}).`;
    }

    return 'Não foi possível concluir a operação com hábitos.';
  }

  private withDefaults(habit: HabitModel): HabitModel {
    return {
      ...habit,
      color: habit.color ?? '#818cf8',
      frequency: habit.frequency ?? 'Todos os dias',
      completedDates: habit.completedDates ?? [],
      notes: habit.notes ?? []
    };
  }
}
