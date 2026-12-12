import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Icones de servico/equipamento: tracado unico em grade 24x24, cor herdada (currentColor). */
export type ServiceIconName =
  | 'estacao-total'
  | 'camadas'
  | 'gnss'
  | 'drone'
  | 'documento'
  | 'escavadeira'
  | 'obra'
  | 'parcelamento'
  | 'estudo'
  | 'locacao'
  | 'rural';

@Component({
  selector: 'app-service-icon',
  templateUrl: './service-icon.component.html',
  styleUrls: ['./service-icon.component.scss'],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServiceIconComponent {
  readonly name = input.required<ServiceIconName>();
}
