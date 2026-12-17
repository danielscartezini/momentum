export interface HeatmapDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
  label: string;
}

export interface HeatmapWeek {
  monthLabel: string;
  days: Array<HeatmapDay | null>;
}

export function toIsoDate(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function buildAnnualHeatmap(
  dailyCounts: ReadonlyMap<string, number>,
  maxDailyCount: number,
  currentDate = new Date()
): HeatmapWeek[] {
  const today = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate());
  const yearStart = new Date(today.getFullYear(), 0, 1);
  const weekStart = new Date(yearStart);
  weekStart.setDate(yearStart.getDate() - ((yearStart.getDay() + 6) % 7));
  const weeks: HeatmapWeek[] = [];

  while (weekStart <= today) {
    const days = Array.from({ length: 7 }, (_, index): HeatmapDay | null => {
      const date = new Date(weekStart);
      date.setDate(weekStart.getDate() + index);
      if (date < yearStart || date > today) return null;

      const isoDate = toIsoDate(date);
      const count = dailyCounts.get(isoDate) ?? 0;
      const level = count === 0
        ? 0
        : Math.min(4, Math.ceil((count / Math.max(1, maxDailyCount)) * 4)) as 1 | 2 | 3 | 4;
      const dateLabel = new Intl.DateTimeFormat('pt-BR', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      }).format(date);
      const inclusionLabel = count === 1 ? '1 inclusão' : `${count} inclusões`;

      return { date: isoDate, count, level, label: `${inclusionLabel} em ${dateLabel}` };
    });

    const firstOfMonth = days.find(day => day?.date.endsWith('-01'));
    const monthLabel = weeks.length === 0
      ? new Intl.DateTimeFormat('pt-BR', { month: 'short' }).format(yearStart)
      : firstOfMonth
        ? new Intl.DateTimeFormat('pt-BR', { month: 'short' }).format(new Date(`${firstOfMonth.date}T12:00:00`))
        : '';
    weeks.push({ monthLabel, days });
    weekStart.setDate(weekStart.getDate() + 7);
  }

  return weeks;
}
