import { TestBed } from '@angular/core/testing';
import { ServiceIconComponent, ServiceIconName } from './service-icon.component';

const NAMES: ServiceIconName[] = [
  'estacao-total',
  'camadas',
  'gnss',
  'drone',
  'documento',
  'escavadeira',
  'obra',
  'parcelamento',
  'estudo',
  'locacao',
  'rural',
];

describe('ServiceIconComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ServiceIconComponent] }).compileComponents();
  });

  for (const name of NAMES) {
    it(`desenha o icone "${name}" como SVG decorativo`, () => {
      const fixture = TestBed.createComponent(ServiceIconComponent);
      fixture.componentRef.setInput('name', name);
      fixture.detectChanges();

      const svg: SVGSVGElement = fixture.nativeElement.querySelector('svg');
      expect(svg.getAttribute('aria-hidden')).toBe('true');
      // cada @case precisa desenhar algo: um nome sem case renderiza um <svg> vazio
      expect(svg.children.length).toBeGreaterThan(0);
      expect(svg.children[0].namespaceURI).toBe('http://www.w3.org/2000/svg');
    });
  }
});
