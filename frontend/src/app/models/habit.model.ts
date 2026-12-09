export interface HabitNote {
  date: string;
  tag: string; // ex: 'Foco Alto', 'Excelente', 'Regular'
  content: string;
}

export interface HabitModel {
  id?: number;
  habitName: string;
  habitDescription: string;
  color: string; // ex: '#818cf8' (Roxo), '#34d399' (Verde), '#fbbf24' (Amarelo)
  frequency: 'Todos os dias' | 'Dias úteis' | 'Finais de semana' | 'Personalizado';
  reminderTime?: string; // ex: '07:30'
  reminderActive?: boolean;
  completedDates: string[]; // Datas no formato 'YYYY-MM-DD'
  notes?: HabitNote[];
}