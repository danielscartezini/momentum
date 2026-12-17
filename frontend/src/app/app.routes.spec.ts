import { Habits } from './components/habits/habits';
import { Settings } from './components/settings/settings';
import { Statistics } from './components/statistics/statistics';
import { routes } from './app.routes';

describe('application routes', () => {
  it('registers the habits, statistics, and settings pages', () => {
    expect(routes.find(route => route.path === 'habitos')?.component).toBe(Habits);
    expect(routes.find(route => route.path === 'estatisticas')?.component).toBe(Statistics);
    expect(routes.find(route => route.path === 'configuracoes')?.component).toBe(Settings);
  });
});
