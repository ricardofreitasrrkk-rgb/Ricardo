
import React from 'react';
import { Campaign, Car, ServiceType } from './types';

export const CAMPAIGNS: Campaign[] = [
  {
    id: 1,
    title: "Indique & Ganhe",
    icon: "👥",
    description: "Indique 2 amigos e ganhe 20.000 Kz em bónus.",
    rules: "O cliente indica 2 novos clientes. Ambos fazem qualquer serviço. O indicador ganha o bónus.",
    reward: "20.000 Kz (Desconto/Crédito)",
    active: true
  },
  {
    id: 2,
    title: "Check-up Elétrico Premiado",
    icon: "🔌",
    description: "Todo diagnóstico entra no sorteio mensal.",
    rules: "Faça um diagnóstico ou programação. Entrada automática no sorteio de fim de mês.",
    reward: "20.000 Kz em serviços",
    active: true
  },
  {
    id: 3,
    title: "Sorteio Redes Sociais",
    icon: "📱",
    description: "Siga @rf_car_oficina e ganhe bónus.",
    rules: "Seguir @rf_car_oficina, curtir, partilhar e marcar 3 amigos com a marca do carro.",
    reward: "20.000 Kz em bónus",
    active: true
  },
  {
    id: 4,
    title: "Cliente Fiel RF",
    icon: "⭐",
    description: "A cada 3 serviços, ganhe um cupão.",
    rules: "Realize 3 serviços. Receba um cupão para o sorteio de bónus.",
    reward: "Sorteio de 20.000 Kz",
    active: true
  },
  {
    id: 5,
    title: "Traga um Amigo",
    icon: "🤝",
    description: "Venha com um amigo e ganhe na hora.",
    rules: "Ambos fazem serviços no mesmo dia. Sorteio imediato entre os dois.",
    reward: "20.000 Kz",
    active: true
  },
  {
    id: 6,
    title: "Sorteio Relâmpago (48h)",
    icon: "⚡",
    description: "Urgência! 2 dias para participar.",
    rules: "Qualquer serviço acima de um valor X nas últimas 48h participa.",
    reward: "20.000 Kz",
    active: false
  },
  {
    id: 7,
    title: "Upgrade do Seu Carro",
    icon: "🚗",
    description: "Programação + Diagnóstico Grátis.",
    rules: "Faça programação, codificação ou frio auto. Receba número para sorteio.",
    reward: "20.000 Kz + Diagnóstico Grátis",
    active: true
  },
  {
    id: 8,
    title: "Aniversariante do Mês",
    icon: "🎂",
    description: "Celebre connosco e ganhe.",
    rules: "Faz anos este mês? Participa automaticamente ao realizar qualquer serviço.",
    reward: "20.000 Kz em serviços",
    active: true
  },
  {
    id: 9,
    title: "Sorteio por Marca",
    icon: "🚘",
    description: "Semana da Marca (Toyota/BMW/Hyundai).",
    rules: "Clientes da marca da semana participam do sorteio exclusivo.",
    reward: "20.000 Kz",
    active: true
  },
  {
    id: 10,
    title: "Desafio RF (Top 2)",
    icon: "🏁",
    description: "O primeiro a trazer 2 clientes ganha.",
    rules: "Limite de 1 vencedor por semana. Quem trouxer 2 novos clientes primeiro.",
    reward: "20.000 Kz Imediato",
    active: true
  }
];

export const MOCK_CARS: Car[] = [
  {
    id: '1',
    brand: 'Toyota',
    model: 'Land Cruiser Prado',
    price: 15000000,
    description: 'Estado impecável, revisões em dia na RF Car.',
    imageUrl: 'https://picsum.photos/seed/toyota/800/600',
    comments: [
      { id: 'c1', user: 'João', text: 'Aceita troca por Hilux?', date: '2023-10-25' }
    ]
  },
  {
    id: '2',
    brand: 'BMW',
    model: 'X5 M50d',
    price: 22000000,
    description: 'Potência e conforto. Todo equipado.',
    imageUrl: 'https://picsum.photos/seed/bmw/800/600',
    comments: []
  },
  {
    id: '3',
    brand: 'Hyundai',
    model: 'Santa Fe',
    price: 12500000,
    description: 'Familiar e econômico. Venda rápida.',
    imageUrl: 'https://picsum.photos/seed/hyundai/800/600',
    comments: []
  }
];
