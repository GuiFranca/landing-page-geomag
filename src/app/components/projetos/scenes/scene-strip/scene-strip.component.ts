import { Component, Input } from '@angular/core';
import { CaseCard, ThumbCrop } from '../../projetos.types';

/** Lado da miniatura de origem, em pixels (o script de assets gera 600x600). */
const SRC = 600;

@Component({
  selector: 'app-scene-strip',
  standalone: true,
  templateUrl: './scene-strip.component.html',
  styleUrls: ['./scene-strip.component.scss'],
})
export class SceneStripComponent {
  @Input() cases: CaseCard[] = [];

  /**
   * Converte o retangulo de recorte (pixels da origem) em scale + transform-origin.
   * A caixa e 4:3 com object-fit: cover, entao mostra a largura toda e a faixa vertical
   * central da origem (y de 75 a 525). Ampliando z vezes em torno de um ponto fixo, a borda
   * esquerda visivel fica em ox * (1 - 1/z); resolvendo para ox chega-se a origem abaixo.
   */
  cropStyle(crop?: ThumbCrop): Record<string, string> | null {
    if (!crop) return null;
    const zoom = SRC / crop.width;
    const k = 1 - 1 / zoom;
    const viewTop = (SRC - SRC * 0.75) / 2;
    const originX = crop.x / k / SRC;
    const originY = (crop.y - viewTop) / k / (SRC * 0.75);
    return {
      transform: `scale(${zoom.toFixed(3)})`,
      'transform-origin': `${(originX * 100).toFixed(1)}% ${(originY * 100).toFixed(1)}%`,
    };
  }
}
