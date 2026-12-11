import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { HabitCrudModal } from './habit-crud-modal';

describe('HabitCrudModal', () => {
  let component: HabitCrudModal;
  let fixture: ComponentFixture<HabitCrudModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HabitCrudModal],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();

    fixture = TestBed.createComponent(HabitCrudModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
