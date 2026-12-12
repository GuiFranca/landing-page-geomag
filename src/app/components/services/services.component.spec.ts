import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ServicesComponent } from './services.component';

describe('ServicesComponent', () => {
  let fixture: ComponentFixture<ServicesComponent>;
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServicesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ServicesComponent);
    fixture.detectChanges();
    el = fixture.nativeElement;
  });

  it('mantem todos os servicos no HTML, marcando os excedentes do mobile', () => {
    const cards = el.querySelectorAll('.feat-card:not(.feat-card--cta)');
    const extras = el.querySelectorAll('.feat-card--extra');
    const total = fixture.componentInstance.services.length;
    expect(cards.length).toBe(total);
    expect(extras.length).toBe(total - fixture.componentInstance.mobileVisible);
  });

  it('abre a lista completa e remove o botao ao clicar em "Ver todos"', async () => {
    const button = el.querySelector<HTMLButtonElement>('.features-more');
    expect(button).toBeTruthy();
    expect(button!.getAttribute('aria-expanded')).toBe('false');

    button!.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(el.querySelector('.features-grid')!.classList).toContain('features-grid--open');
    expect(el.querySelector('.features-more')).toBeNull();
  });
});
