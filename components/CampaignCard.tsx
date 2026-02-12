
import React from 'react';
import { Campaign } from '../types';

interface CampaignCardProps {
  campaign: Campaign;
  onAccept: (id: number) => void;
}

export const CampaignCard: React.FC<CampaignCardProps> = ({ campaign, onAccept }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col h-full transition-all hover:shadow-md hover:border-blue-200">
      <div className="text-4xl mb-4">{campaign.icon}</div>
      <h3 className="text-xl font-bold text-slate-800 mb-2">{campaign.title}</h3>
      <p className="text-slate-600 text-sm mb-4 flex-grow">{campaign.description}</p>
      
      <div className="bg-blue-50 p-3 rounded-lg mb-4 border border-blue-100">
        <p className="text-xs font-semibold text-blue-700 uppercase tracking-wider mb-1">Prémio:</p>
        <p className="text-blue-900 font-bold">{campaign.reward}</p>
      </div>

      <div className="mb-4">
        <p className="text-xs text-slate-400 font-medium uppercase mb-1">Regras:</p>
        <p className="text-xs text-slate-500 italic leading-relaxed">{campaign.rules}</p>
      </div>

      <button 
        onClick={() => onAccept(campaign.id)}
        className="w-full py-2.5 px-4 bg-slate-900 text-white font-semibold rounded-xl hover:bg-blue-600 transition-colors focus:ring-4 focus:ring-blue-100"
      >
        Iniciar Desafio
      </button>
    </div>
  );
};
