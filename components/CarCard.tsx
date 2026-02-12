
import React, { useState } from 'react';
import { Car, Comment } from '../types';

interface CarCardProps {
  car: Car;
  onUpdate: (id: string, updates: Partial<Car>) => void;
  onAddComment: (carId: string, comment: string) => void;
}

export const CarCard: React.FC<CarCardProps> = ({ car, onUpdate, onAddComment }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newPrice, setNewPrice] = useState(car.price.toString());
  const [newDesc, setNewDesc] = useState(car.description);
  const [newComment, setNewComment] = useState("");

  const handleSave = () => {
    onUpdate(car.id, { price: parseFloat(newPrice), description: newDesc });
    setIsEditing(false);
  };

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 group transition-all">
      <div className="relative h-56 overflow-hidden">
        <img 
          src={car.imageUrl} 
          alt={car.model} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-white text-sm font-bold">
          {car.brand}
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-slate-900">{car.model}</h3>
          {!isEditing && (
            <span className="text-blue-600 font-bold text-lg">
              {car.price.toLocaleString()} Kz
            </span>
          )}
        </div>

        {isEditing ? (
          <div className="space-y-4 mb-4">
            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase">Preço (Kz)</label>
              <input 
                type="number" 
                value={newPrice} 
                onChange={(e) => setNewPrice(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-400 uppercase">Descrição</label>
              <textarea 
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                rows={2}
              />
            </div>
            <div className="flex gap-2">
              <button onClick={handleSave} className="flex-1 py-2 bg-green-600 text-white rounded-lg font-medium">Salvar</button>
              <button onClick={() => setIsEditing(false)} className="flex-1 py-2 bg-slate-100 text-slate-600 rounded-lg font-medium">Cancelar</button>
            </div>
          </div>
        ) : (
          <>
            <p className="text-slate-600 text-sm mb-6 line-clamp-2">{car.description}</p>
            <div className="flex gap-2 mb-6">
              <button 
                onClick={() => setIsEditing(true)}
                className="flex-1 py-2 text-sm font-semibold border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
              >
                Editar Detalhes
              </button>
              <button 
                className="flex-1 py-2 text-sm font-semibold border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
                onClick={() => {
                  const input = document.createElement('input');
                  input.type = 'file';
                  input.onchange = (e: any) => {
                    const file = e.target.files[0];
                    if(file) {
                      const reader = new FileReader();
                      reader.onload = (re) => onUpdate(car.id, { imageUrl: re.target?.result as string });
                      reader.readAsDataURL(file);
                    }
                  }
                  input.click();
                }}
              >
                Mudar Foto
              </button>
            </div>
          </>
        )}

        <div className="border-t pt-4">
          <h4 className="text-xs font-bold text-slate-400 uppercase mb-3">Negociação e Comentários</h4>
          <div className="space-y-2 mb-4 max-h-32 overflow-y-auto">
            {car.comments.length > 0 ? car.comments.map(c => (
              <div key={c.id} className="bg-slate-50 p-2 rounded-lg text-xs">
                <span className="font-bold text-slate-700">{c.user}:</span> {c.text}
              </div>
            )) : (
              <p className="text-xs text-slate-400 italic text-center py-2">Sem propostas ainda.</p>
            )}
          </div>
          <div className="flex gap-2">
            <input 
              type="text" 
              placeholder="Fazer oferta ou perguntar..." 
              className="flex-grow px-3 py-2 text-sm bg-slate-50 border rounded-xl"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
            />
            <button 
              onClick={() => {
                if(newComment) {
                  onAddComment(car.id, newComment);
                  setNewComment("");
                }
              }}
              className="p-2 bg-blue-600 text-white rounded-xl"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
