
export enum ServiceType {
  DIAGNOSTICO = 'Diagnóstico',
  PROGRAMACAO = 'Programação',
  CODIFICACAO = 'Codificação',
  ELETRICIDADE = 'Eletricidade',
  MECANICA = 'Mecânica',
  FRIO_AUTO = 'Frio Auto'
}

export interface Comment {
  id: string;
  user: string;
  text: string;
  date: string;
}

export interface Car {
  id: string;
  model: string;
  brand: string;
  price: number;
  description: string;
  imageUrl: string;
  comments: Comment[];
}

export interface Campaign {
  id: number;
  title: string;
  icon: string;
  rules: string;
  description: string;
  reward: string;
  active: boolean;
}

export interface UserProgress {
  referrals: number;
  servicesDone: number;
  points: number;
}
