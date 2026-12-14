import { Component } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

import { RevealDirective } from '../../directives/reveal.directive';

interface Client {
  name: string;
  logo: string;
  /**
   * Logo cujo desenho depende de areas vazadas (texto claro dentro de forma escura): em
   * silhueta vira um bloco, entao usa tons de cinza invertidos em vez de silhueta.
   */
  knockout?: boolean;
  /**
   * Logo quase quadrado (largura/altura < 1.5): na caixa larga ele e limitado pela altura e
   * fica bem menor que os logotipos horizontais, entao perde padding vertical para crescer.
   */
  compact?: boolean;
  /**
   * Ajuste otico: area visivel do desenho na caixa, medida no proprio arquivo, comparada a
   * mediana dos logos (fator = raiz da razao, limitado a 0.8–1.3). Logos pesados (pilula
   * cheia) diminuem; tracos finos ou marcas pequenas crescem. So muda o tamanho exibido.
   */
  scale?: number;
}

@Component({
  selector: 'app-clients',
  templateUrl: './clients.component.html',
  styleUrls: ['./clients.component.scss'],
  standalone: true,
  imports: [RevealDirective, NgTemplateOutlet],
})
export class ClientsComponent {
  tooltipText = '';
  tooltipX = 0;
  tooltipY = 0;
  tooltipVisible = false;

  clients: Client[] = [
    { name: 'Armelin', logo: 'assets/images/clientes/armelin.webp', compact: true },
    { name: 'Azul Empreendimentos', logo: 'assets/images/clientes/azul.webp' },
    // unico cliente do setor publico: na 3a posicao ele aparece na primeira linha do mobile e
    // no meio da faixa do desktop ao carregar (a 1a posicao nasce na borda esmaecida);
    // os demais seguem em ordem alfabetica
    {
      name: 'Prefeitura de Capivari',
      logo: 'assets/images/clientes/prefeitura-capivari.webp',
      compact: true,
      scale: 1.15,
    },
    { name: 'CAWF Empreendimentos', logo: 'assets/images/clientes/cawf.webp', scale: 0.8 },
    { name: 'CPFL Energia', logo: 'assets/images/clientes/cpfl.webp', compact: true, scale: 1.08 },
    { name: 'Ferezini Engenharia', logo: 'assets/images/clientes/ferezini.webp' },
    {
      name: 'Fornaziero Estruturas Metálicas',
      logo: 'assets/images/clientes/fornaziero.webp',
      scale: 0.91,
    },
    { name: 'Granja Lobo', logo: 'assets/images/clientes/granja-lobo.webp', scale: 1.08 },
    { name: 'Longitude', logo: 'assets/images/clientes/longitude.webp' },
    { name: 'Martiterra Urbanização', logo: 'assets/images/clientes/martiterra.webp' },
    { name: 'Pet Food Solution', logo: 'assets/images/clientes/pet-food.webp' },
    { name: 'Projesan', logo: 'assets/images/clientes/projesan.webp', compact: true, scale: 1.3 },
    {
      name: 'São Carlos',
      logo: 'assets/images/clientes/sao-carlos.webp',
      compact: true,
      scale: 1.3,
    },
    { name: 'Solve Brasil', logo: 'assets/images/clientes/solve.webp' },
    { name: 'Superior', logo: 'assets/images/clientes/superior.webp', knockout: true, scale: 0.8 },
    {
      name: 'Teani Engenharia',
      logo: 'assets/images/clientes/teani.webp',
      compact: true,
      scale: 1.28,
    },
    { name: 'TPF Engenharia', logo: 'assets/images/clientes/tpf.webp', scale: 1.45 },
    { name: 'VEC', logo: 'assets/images/clientes/vec.webp', knockout: true, scale: 0.91 },
    { name: 'Vettor', logo: 'assets/images/clientes/vettor.webp', scale: 1.1 },
    { name: 'Zorzi', logo: 'assets/images/clientes/zorzi.webp', scale: 1.3 },
    {
      name: 'Zuin Empreendimentos',
      logo: 'assets/images/clientes/zuin.webp',
      compact: true,
      scale: 0.92,
    },
  ];

  /** Desktop: duas faixas em sentidos opostos (uma faixa so deixava a secao rala). */
  readonly rows: Client[][] = [
    this.clients.slice(0, Math.ceil(this.clients.length / 2)),
    this.clients.slice(Math.ceil(this.clients.length / 2)),
  ];

  showTooltip(event: MouseEvent, name: string): void {
    const el = event.target as HTMLElement;
    const rect = el.getBoundingClientRect();
    this.tooltipText = name;
    this.tooltipX = rect.left + rect.width / 2;
    this.tooltipY = rect.top - 8;
    this.tooltipVisible = true;
  }

  hideTooltip(): void {
    this.tooltipVisible = false;
  }
}
