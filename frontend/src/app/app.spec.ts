import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])]
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.brand-name')?.textContent).toContain('Momentum');
  });

  it('shows the shared navigation for all main pages', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const links = Array.from(fixture.nativeElement.querySelectorAll('nav a')) as HTMLAnchorElement[];
    expect(links.map(link => link.textContent?.trim())).toEqual([
      'Dashboard',
      'Hábitos',
      'Estatísticas',
      'Configurações'
    ]);
    expect(links.map(link => link.getAttribute('href'))).toEqual([
      '/',
      '/habitos',
      '/estatisticas',
      '/configuracoes'
    ]);
    expect(fixture.nativeElement.querySelector('footer')).toBeTruthy();
  });
});
