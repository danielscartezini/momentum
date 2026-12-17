import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { HttpTestingController } from '@angular/common/http/testing';
import { RouterTestingHarness } from '@angular/router/testing';
import { HabitDetail } from './habit-detail';

describe('HabitDetail', () => {
  let component: HabitDetail;
  let harness: RouterTestingHarness;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HabitDetail],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([{ path: 'habitos/:id', component: HabitDetail }])
      ]
    }).compileComponents();

    harness = await RouterTestingHarness.create();
    component = await harness.navigateByUrl('/habitos/1', HabitDetail);
    TestBed.inject(HttpTestingController).expectOne('/api/habits').flush([]);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('does not silently fall back to habit ID 1 when the URL has an invalid ID', async () => {
    component = await harness.navigateByUrl('/habitos/not-an-id', HabitDetail);
    expect(component.habitId()).toBeUndefined();
    expect(component.habit()).toBeUndefined();
  });

  it('calculates the detail metrics and heatmap from recorded completion dates', () => {
    const today = new Date();
    const completedDates = Array.from({ length: 3 }, (_, index) => {
      const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - index);
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    });
    component.habitService.habits.set([{
      id: 1,
      habitName: 'Leitura',
      habitDescription: 'Ler todos os dias',
      color: '#818cf8',
      frequency: 'Todos os dias',
      completedDates
    }]);

    expect(component.currentStreak()).toBe(3);
    expect(component.bestStreak()).toBe(3);
    expect(component.completedThisYear()).toBe(3);
    expect(component.successRate()).toBe(100);
    expect(component.bestMonth()).toMatchObject({ completed: 3, planned: 3, percentage: 100 });
    expect(component.heatmapWeeks().flatMap(week => week.days).filter(day => day?.level === 4)).toHaveLength(3);
  });

  it('does not invent schedule-based statistics for a personalized frequency', () => {
    component.habitService.habits.set([{
      id: 1,
      habitName: 'Leitura',
      habitDescription: 'Ler quando possível',
      color: '#818cf8',
      frequency: 'Personalizado',
      completedDates: ['2026-12-10']
    }]);

    expect(component.currentStreak()).toBeNull();
    expect(component.bestStreak()).toBeNull();
    expect(component.successRate()).toBeNull();
    expect(component.weekdayStats().every(day => day.pct === null)).toBe(true);
  });
});
