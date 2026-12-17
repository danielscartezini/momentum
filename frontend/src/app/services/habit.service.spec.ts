import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { HabitService } from './habit.service';

describe('HabitService', () => {
  let service: HabitService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(HabitService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('loads habits from the API and fills display defaults', () => {
    service.loadHabits();

    http.expectOne('/api/habits').flush([{
      id: 4,
      habitName: 'Leitura',
      habitDescription: 'Ler diariamente'
    }]);

    expect(service.habits()).toEqual([{
      id: 4,
      habitName: 'Leitura',
      habitDescription: 'Ler diariamente',
      color: '#818cf8',
      frequency: 'Todos os dias',
      completedDates: [],
      notes: []
    }]);
  });

  it('adds a created habit to the shared list using the server-generated ID', () => {
    const newHabit = {
      habitName: 'Leitura',
      habitDescription: 'Ler diariamente',
      color: '#34d399',
      frequency: 'Todos os dias' as const,
      completedDates: []
    };

    service.createHabit(newHabit).subscribe();
    http.expectOne({ method: 'POST', url: '/api/habits' }).flush({ ...newHabit, id: 7 });

    expect(service.habits()[0].id).toBe(7);
  });
});
