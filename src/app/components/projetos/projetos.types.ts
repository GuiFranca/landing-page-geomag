export interface VideoAsset {
  src: string;
  poster: string;
  durationSec?: number;
}

export interface Layer {
  src: string;
  srcset?: string;
  label: string;
  desc: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
  caption?: string;
}

/** Retangulo de recorte em pixels da miniatura de origem (quadrada, 600x600). */
export interface ThumbCrop {
  x: number;
  y: number;
  width: number;
}

export interface CaseCard {
  id: string;
  thumb: string;
  alt: string;
  /** Legenda curta exibida sob a miniatura. */
  caption: string;
  /**
   * Enquadramento dentro da prancha: as miniaturas sao pranchas inteiras (margem branca,
   * cunha do ortomosaico, tabela de legenda). O recorte fica nos dados, e nao no JPG,
   * porque o script de assets regenera os JPGs a partir das pranchas originais.
   */
  crop?: ThumbCrop;
}

export interface HeroScene {
  kind: 'hero';
  video: VideoAsset;
  title: string;
  kicker: string;
}

export interface LayerMorphScene {
  kind: 'layer-morph';
  layers: Layer[];
  embeddedVideo?: VideoAsset;
}

export interface StripScene {
  kind: 'strip';
  cases: CaseCard[];
}

export type Scene = HeroScene | LayerMorphScene | StripScene;
