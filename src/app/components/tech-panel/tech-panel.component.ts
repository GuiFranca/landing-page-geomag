import { Component } from '@angular/core';

import { RevealDirective } from '../../directives/reveal.directive';
import { ServiceIconComponent, ServiceIconName } from '../service-icon/service-icon.component';

interface Technology {
  name: string;
  description: string;
  spec: { value: string; label: string };
  icon: ServiceIconName;
}

@Component({
  selector: 'app-tech-panel',
  templateUrl: './tech-panel.component.html',
  styleUrls: ['./tech-panel.component.scss'],
  standalone: true,
  imports: [RevealDirective, ServiceIconComponent],
})
export class TechPanelComponent {
  technologies: Technology[] = [
    {
      name: 'GNSS/RTK',
      description: 'Posicionamento por satélite com precisão centimétrica em tempo real.',
      spec: { value: '±2 cm', label: 'em tempo real' },
      icon: 'gnss',
    },
    {
      name: 'Estação Total',
      description: 'Medição angular e de distâncias com tecnologia robótica automatizada.',
      spec: { value: '1″', label: 'de precisão angular' },
      icon: 'estacao-total',
    },
    {
      name: 'Drones',
      description: 'Aerofotogrametria e mapeamento aéreo com câmeras de alta resolução.',
      spec: { value: 'RTK', label: 'correção durante o voo' },
      icon: 'drone',
    },
  ];
}
