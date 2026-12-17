import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { Dashboard } from './dashboard';

describe('Dashboard', () => {
  let component: Dashboard;
  let fixture: ComponentFixture<Dashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dashboard],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(Dashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
    TestBed.inject(HttpTestingController).expectOne('/api/habits').flush([]);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('switches to a real calendar month when the month button is selected', () => {
    const monthButton = fixture.nativeElement.querySelectorAll('.period-tabs .tab')[1] as HTMLButtonElement;
    monthButton.click();
    fixture.detectChanges();

    const monthDays = component.calendarDays().filter(day => day !== null);
    expect(component.selectedPeriod()).toBe('month');
    expect(monthDays).toHaveLength(new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate());
    expect(component.periodTitle()).toContain(String(new Date().getFullYear()));
  });

  it('calculates the best streak and consistency from recorded completions', () => {
    const completedDates = component.weekDays.filter(day => !day.isFuture).map(day => day.isoDate);
    component.habits.set([{
      id: 1,
      habitName: 'Leitura',
      habitDescription: 'Ler todos os dias',
      color: '#818cf8',
      frequency: 'Todos os dias',
      completedDates
    }]);

    expect(component.bestStreak()).toEqual({ days: completedDates.length, habitName: 'Leitura' });
    expect(component.periodStats()).toEqual({
      completed: completedDates.length,
      planned: completedDates.length,
      percentage: 100
    });

    component.selectPeriod('month');
    const currentMonthCompletions = completedDates.filter(date => date.startsWith(
      `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-`
    ));
    expect(component.periodStats().completed).toBe(currentMonthCompletions.length);
    expect(component.periodStats().planned).toBe(new Date().getDate());
  });

  it('shows zero metrics instead of sample values when no habits exist', () => {
    expect(component.bestStreak()).toEqual({ days: 0, habitName: '' });
    expect(component.periodStats()).toEqual({ completed: 0, planned: 0, percentage: 0 });
  });
});
