import { Component, signal } from '@angular/core';

import { RevealDirective } from '../../directives/reveal.directive';

interface Service {
  title: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss'],
  standalone: true,
  imports: [RevealDirective],
})
export class ServicesComponent {
  /** No mobile so os primeiros N servicos aparecem ate o usuario pedir a lista completa. */
  readonly mobileVisible = 6;
  readonly expanded = signal(false);

  services: Service[] = [
    {
      title: 'Levantamento Topográfico',
      description:
        'Levantamentos planialtimétricos com estação total e GNSS, fornecendo dados precisos para projetos de engenharia e construção civil.',
      icon: 'assets/images/services/estacao-total.png',
    },
    {
      title: 'Mapeamento Cartográfico (SIG)',
      description:
        'Elaboração de mapas temáticos e bases cartográficas digitais integradas a sistemas de informação geográfica para análise e planejamento territorial.',
      icon: 'assets/images/services/geologico.png',
    },
    {
      title: 'Georreferenciamento',
      description:
        'Georreferenciamento de imóveis rurais e urbanos conforme normas do INCRA, com certificação e registro em cartório.',
      icon: 'assets/images/services/rover.png',
    },
    {
      title: 'Aerofotogrametria',
      description:
        'Levantamentos aerofotogramétricos com drones de alta resolução para geração de ortomosaicos, MDT e modelos tridimensionais.',
      icon: 'assets/images/services/drone.png',
    },
    {
      title: 'Regularização de Imóvel',
      description:
        'Regularização de imóveis urbanos e rurais, com levantamento, memorial descritivo e acompanhamento processual junto aos órgãos competentes.',
      icon: 'assets/images/services/verificado.png',
    },
    {
      title: 'Projeto e Acompanhamento de Terraplenagem',
      description:
        'Projetos de corte e aterro com cálculo de volumes, acompanhamento topográfico e controle geométrico durante toda a execução.',
      icon: 'assets/images/services/escavadora.png',
    },
    {
      title: 'Topografia para Obras',
      description:
        'Locação de obras, controle geométrico e acompanhamento topográfico durante toda a execução do projeto de construção.',
      icon: 'assets/images/services/construcao.png',
    },
    {
      title: 'Desmembramento de Imóveis',
      description:
        'Parcelamento de glebas e lotes com memorial descritivo, plantas e aprovação junto aos órgãos competentes municipais e estaduais.',
      icon: 'assets/images/services/divisao-areas.png',
    },
    {
      title: 'Estudo de Empreendimento',
      description:
        'Análise topográfica e estudos de viabilidade para empreendimentos imobiliários, industriais e de infraestrutura.',
      icon: 'assets/images/services/engenheiro.png',
    },
    {
      title: 'Locação de Divisas e Infra',
      description:
        'Locação de divisas, implantação de infraestrutura e demarcação de redes com precisão milimétrica em campo.',
      icon: 'assets/images/services/locacao.png',
    },
    {
      title: 'Cadastro Ambiental Rural (CAR)',
      description:
        'Elaboração e regularização do Cadastro Ambiental Rural conforme legislação vigente, com georreferenciamento e submissão ao SICAR.',
      icon: 'assets/images/services/fazenda.png',
    },
  ];
}
