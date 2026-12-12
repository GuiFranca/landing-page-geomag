import { Component } from '@angular/core';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
  standalone: true,
  imports: [],
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
  whatsappUrl = `https://wa.me/${environment.whatsappNumber}`;
  // 55 + DDD + numero -> "(19) 98183-7219"
  whatsappLabel = environment.whatsappNumber
    .replace(/^55/, '')
    .replace(/^(\d{2})(\d{4,5})(\d{4})$/, '($1) $2-$3');
  mapsUrl =
    'https://www.google.com/maps/place/GeoMAG+-+Topografia+%26+Projetos/@-22.9980153,-47.4944111,17.31z/data=!4m6!3m5!1s0x94c61c5564326e43:0x41798ab6376e004c!8m2!3d-22.9941702!4d-47.4901624!16s%2Fg%2F11d_y8rbzt';

  serviceLinks = [
    { label: 'Levantamento Topográfico', href: '#servicos' },
    { label: 'Georreferenciamento', href: '#servicos' },
    { label: 'Aerofotogrametria', href: '#servicos' },
    { label: 'Topografia para Obras', href: '#servicos' },
    { label: 'Regularização de Imóvel', href: '#servicos' },
  ];

  techLinks = [
    { label: 'GNSS RTK', href: '#tecnologia' },
    { label: 'Estação Total', href: '#tecnologia' },
    { label: 'Drones/UAV', href: '#tecnologia' },
  ];

  companyLinks = [{ label: 'Contato', href: '#contato' }];
}
