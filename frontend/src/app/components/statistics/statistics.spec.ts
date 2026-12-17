import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Statistics } from './statistics';

describe('Statistics', () => {
  let component: Statistics;
  let fixture: ComponentFixture<Statistics>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Statistics],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();

    fixture = TestBed.createComponent(Statistics);
    component = fixture.componentInstance;
    fixture.detectChanges();
    TestBed.inject(HttpTestingController).expectOne('/api/habits').flush([]);
  });

  it('aggregates unique daily completions across habits and exposes tooltip counts', () => {
    const today = new Date();
    const todayIso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    const yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
    const yesterdayIso = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;

    component.habitService.habits.set([
      {
        id: 1,
        habitName: 'Leitura',
        habitDescription: '',
        color: '#818cf8',
        frequency: 'Todos os dias',
        completedDates: [todayIso, todayIso, yesterdayIso]
      },
      {
        id: 2,
        habitName: 'Exercício',
        habitDescription: '',
        color: '#4edea3',
        frequency: 'Todos os dias',
        completedDates: [todayIso]
      }
    ]);
    fixture.detectChanges();

    const cells = component.heatmapWeeks().flatMap(week => week.days);
    expect(component.dailyCompletions().get(todayIso)).toBe(2);
    expect(cells.find(day => day?.date === todayIso)).toMatchObject({ count: 2, level: 4 });
    expect(cells.find(day => day?.date === yesterdayIso)).toMatchObject({ count: 1, level: 2 });
    expect(fixture.nativeElement.querySelector(`[title^="2 inclusões"]`)).toBeTruthy();
  });
});
