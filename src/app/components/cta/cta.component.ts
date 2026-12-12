import { Component } from '@angular/core';
import { RevealDirective } from '../../directives/reveal.directive';
import { environment } from '../../../environments/environment';
import { trackWhatsAppClick, trackEmailClick } from '../../shared/analytics';

@Component({
  selector: 'app-cta',
  templateUrl: './cta.component.html',
  styleUrls: ['./cta.component.scss'],
  standalone: true,
  imports: [RevealDirective],
})
export class CtaComponent {
  /** Numero legivel, ex. (19) 98183-7219: quem nao quer tocar no botao ve o contato direto. */
  whatsappLabel = environment.whatsappNumber
    .replace(/^55/, '')
    .replace(/^(\d{2})(\d{4,5})(\d{4})$/, '($1) $2-$3');
  whatsappUrl = `https://wa.me/${environment.whatsappNumber}?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20os%20servi%C3%A7os%20da%20GeoMAG.`;
  emailUrl = 'mailto:cesar@geomag.live';

  onWhatsAppClick(): void {
    trackWhatsAppClick('cta_final');
  }

  onEmailClick(): void {
    trackEmailClick('cta_final');
  }
}
