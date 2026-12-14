import { Component, HostListener, signal } from '@angular/core';
import { HeroComponent } from '../hero/hero.component';
import { ServicesComponent } from '../services/services.component';
import { ClientsComponent } from '../clients/clients.component';
import { TechPanelComponent } from '../tech-panel/tech-panel.component';
import { CtaComponent } from '../cta/cta.component';
import { ProjetosComponent } from '../projetos/projetos.component';
import { environment } from '../../../environments/environment';
import { trackWhatsAppClick } from '../../shared/analytics';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  standalone: true,
  imports: [
    HeroComponent,
    ServicesComponent,
    ClientsComponent,
    TechPanelComponent,
    CtaComponent,
    ProjetosComponent,
  ],
})
export class HomeComponent {
  whatsappFloatUrl = `https://wa.me/${environment.whatsappNumber}?text=Ol%C3%A1%2C%20preciso%20de%20ajuda%20com%20topografia.`;

  /** No mobile o hero ja tem o CTA de WhatsApp; o botao flutuante so aparece apos rolar. */
  readonly pastHero = signal(false);

  @HostListener('window:scroll')
  onScroll(): void {
    this.pastHero.set(window.scrollY > window.innerHeight * 0.7);
  }

  onWhatsAppClick(): void {
    trackWhatsAppClick('float');
  }
}
