
import React, { useState, useEffect } from 'react';
import { CAMPAIGNS, MOCK_CARS } from './constants';
import { Campaign, Car, Comment } from './types';
import { CampaignCard } from './components/CampaignCard';
import { CarCard } from './components/CarCard';
import { getDiagnosticHelp } from './geminiService';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'market' | 'diagnostic' | 'campaigns'>('home');
  const [cars, setCars] = useState<Car[]>(MOCK_CARS);
  const [diagnosticSymptom, setDiagnosticSymptom] = useState("");
  const [diagResult, setDiagResult] = useState("");
  const [loadingDiag, setLoadingDiag] = useState(false);
  const [userBonus, setUserBonus] = useState(0);

  const handleUpdateCar = (id: string, updates: Partial<Car>) => {
    setCars(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
  };

  const handleAddComment = (carId: string, text: string) => {
    const newComment: Comment = {
      id: Date.now().toString(),
      user: "Cliente",
      text,
      date: new Date().toLocaleDateString()
    };
    setCars(prev => prev.map(c => c.id === carId ? { ...c, comments: [...c.comments, newComment] } : c));
  };

  const handleStartDiagnostic = async () => {
    if (!diagnosticSymptom) return;
    setLoadingDiag(true);
    const result = await getDiagnosticHelp(diagnosticSymptom);
    setDiagResult(result || "Nenhuma informação disponível.");
    setLoadingDiag(false);
  };

  const handleAcceptCampaign = (id: number) => {
    const campaign = CAMPAIGNS.find(c => c.id === id);
    alert(`Desafio "${campaign?.title}" iniciado! Registre seus serviços para acumular bónus.`);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24 lg:pb-0">
      {/* Sidebar / Top Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 lg:top-0 lg:bottom-auto lg:sticky lg:border-t-0 lg:border-b z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="hidden lg:flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">RF</div>
              <span className="font-bold text-xl tracking-tight">Car Oficina</span>
            </div>
            
            <div className="flex w-full lg:w-auto justify-around lg:gap-8">
              {[
                { id: 'home', label: 'Início', icon: '🏠' },
                { id: 'diagnostic', label: 'Diagnóstico', icon: '🩺' },
                { id: 'market', label: 'Venda', icon: '🚗' },
                { id: 'campaigns', label: 'Bónus', icon: '💰' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex flex-col lg:flex-row items-center gap-1 lg:gap-2 px-3 py-2 rounded-xl transition-all ${
                    activeTab === tab.id ? 'text-blue-600 font-bold bg-blue-50' : 'text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  <span className="text-xl">{tab.icon}</span>
                  <span className="text-[10px] lg:text-sm font-medium">{tab.label}</span>
                </button>
              ))}
            </div>

            <div className="hidden lg:block bg-slate-100 px-4 py-2 rounded-full">
              <span className="text-sm font-semibold text-slate-600">Saldo Bónus: </span>
              <span className="text-blue-600 font-bold">{userBonus.toLocaleString()} Kz</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        
        {activeTab === 'home' && (
          <div className="space-y-12">
            <header className="relative bg-slate-900 rounded-[2rem] p-8 lg:p-16 text-white overflow-hidden">
              <div className="relative z-10 max-w-2xl">
                <h1 className="text-4xl lg:text-6xl font-black mb-6 leading-tight">
                  Especialistas em <span className="text-blue-500">Diagnóstico</span> & Mecânica
                </h1>
                <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                  Programação, Codificação, Eletricidade e Venda de Carros. Ganhe até 20.000 Kz em bónus através dos nossos sorteios e campanhas semanais.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button onClick={() => setActiveTab('diagnostic')} className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-2xl font-bold transition-all transform hover:scale-105">
                    Iniciar Diagnóstico
                  </button>
                  <button onClick={() => setActiveTab('campaigns')} className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-2xl font-bold border border-white/20 transition-all">
                    Ver Sorteios
                  </button>
                </div>
              </div>
              <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px]"></div>
            </header>

            <section>
              <div className="flex justify-between items-end mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Nossos Serviços</h2>
                  <p className="text-slate-500">Qualidade certificada para o seu veículo</p>
                </div>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { title: "Diagnóstico", icon: "💻", desc: "Varredura completa de erros" },
                  { title: "Programação", icon: "⚙️", desc: "ECU e módulos eletrônicos" },
                  { title: "Codificação", icon: "🔑", desc: "Novas chaves e módulos" },
                  { title: "Frio Auto", icon: "❄️", desc: "Ar condicionado e refrigeração" }
                ].map((s, i) => (
                  <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
                    <div className="text-3xl mb-4">{s.icon}</div>
                    <h4 className="font-bold text-slate-800">{s.title}</h4>
                    <p className="text-xs text-slate-500 mt-1">{s.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-blue-600 rounded-3xl p-8 text-white">
              <div className="flex flex-col lg:flex-row gap-8 items-center justify-between">
                <div className="max-w-xl">
                  <span className="bg-blue-500 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Destaque</span>
                  <h3 className="text-3xl font-bold mt-4 mb-2">Campanha Indique & Ganhe</h3>
                  <p className="text-blue-100">Traga 2 novos clientes e receba 20.000 Kz em bónus de serviços imediatamente após a conclusão dos trabalhos.</p>
                </div>
                <button 
                  onClick={() => handleAcceptCampaign(1)}
                  className="whitespace-nowrap px-8 py-4 bg-white text-blue-600 font-bold rounded-2xl shadow-xl hover:bg-slate-50 transition-all"
                >
                  Indicar agora
                </button>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'market' && (
          <div className="space-y-8">
            <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h2 className="text-3xl font-black text-slate-900">Marketplace de Veículos</h2>
                <p className="text-slate-500">Venda seu carro ou encontre o seu próximo aqui.</p>
              </div>
              <button className="px-6 py-3 bg-slate-900 text-white font-bold rounded-2xl hover:bg-blue-600 transition-all">
                + Anunciar Carro
              </button>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {cars.map(car => (
                <CarCard 
                  key={car.id} 
                  car={car} 
                  onUpdate={handleUpdateCar} 
                  onAddComment={handleAddComment}
                />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'diagnostic' && (
          <div className="max-w-4xl mx-auto space-y-8">
            <header className="text-center">
              <h2 className="text-3xl font-black text-slate-900">Diagnóstico Digital Assistido</h2>
              <p className="text-slate-500 mt-2">Nossa IA ajuda a identificar problemas antes de você vir à oficina.</p>
            </header>

            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
              <label className="block text-sm font-bold text-slate-700 mb-2">Descreva os sintomas ou erros no painel:</label>
              <textarea 
                className="w-full h-32 p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                placeholder="Ex: Luz da injeção acesa e carro perdendo potência ao subir ladeiras..."
                value={diagnosticSymptom}
                onChange={(e) => setDiagnosticSymptom(e.target.value)}
              />
              <button 
                onClick={handleStartDiagnostic}
                disabled={loadingDiag || !diagnosticSymptom}
                className="mt-4 w-full py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 disabled:opacity-50 transition-all"
              >
                {loadingDiag ? 'Analisando dados...' : 'Gerar Pré-Diagnóstico'}
              </button>

              {diagResult && (
                <div className="mt-8 p-6 bg-slate-900 text-slate-300 rounded-2xl border-l-4 border-blue-500 font-mono text-sm leading-relaxed whitespace-pre-wrap">
                  <div className="flex items-center gap-2 mb-4 text-blue-400 font-bold uppercase text-xs">
                    <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
                    Relatório do Especialista Digital
                  </div>
                  {diagResult}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
               <div className="bg-slate-100 p-4 rounded-2xl flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-xl">🔍</div>
                  <div className="text-xs"><p className="font-bold">Varredura ODB2</p><p className="text-slate-500">Leitura em tempo real</p></div>
               </div>
               <div className="bg-slate-100 p-4 rounded-2xl flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-xl">⚡</div>
                  <div className="text-xs"><p className="font-bold">Sistema Elétrico</p><p className="text-slate-500">Teste de bateria/alternador</p></div>
               </div>
               <div className="bg-slate-100 p-4 rounded-2xl flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-xl">📟</div>
                  <div className="text-xs"><p className="font-bold">Módulos</p><p className="text-slate-500">Programação avançada</p></div>
               </div>
            </div>
          </div>
        )}

        {activeTab === 'campaigns' && (
          <div className="space-y-8">
            <header className="flex flex-col lg:flex-row items-center justify-between bg-white p-8 rounded-3xl border border-slate-100 shadow-sm gap-6">
              <div className="text-center lg:text-left">
                <h2 className="text-3xl font-black text-slate-900">Sorteios & Bónus de 20.000 Kz</h2>
                <p className="text-slate-500 max-w-lg mt-2">Ganhe descontos e créditos exclusivos participando de nossos desafios semanais e mensais. O dinheiro que você economiza é bónus direto!</p>
              </div>
              <div className="flex items-center gap-4 bg-blue-50 px-6 py-4 rounded-2xl border border-blue-100">
                <div className="text-3xl">🏆</div>
                <div>
                  <p className="text-xs font-bold text-blue-600 uppercase">Total já Distribuído</p>
                  <p className="text-xl font-black text-blue-900">420.000 Kz</p>
                </div>
              </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {CAMPAIGNS.map(campaign => (
                <CampaignCard 
                  key={campaign.id} 
                  campaign={campaign} 
                  onAccept={handleAcceptCampaign}
                />
              ))}
            </div>

            <div className="bg-amber-50 border border-amber-100 rounded-3xl p-8 mt-12">
               <h3 className="text-xl font-bold text-amber-900 flex items-center gap-2 mb-4">
                 💡 Dicas para Ganhar Mais
               </h3>
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    "Sempre tire foto/vídeo ao ganhar (Prova Social)",
                    "Use os bónus em serviços de manutenção preventiva",
                    "Acompanhe nossos stories no WhatsApp (+244 934 764 904)",
                    "Participe dos desafios relâmpago de 48h"
                  ].map((dica, i) => (
                    <div key={i} className="flex gap-2 text-sm text-amber-800">
                      <span className="text-amber-500">✔</span>
                      {dica}
                    </div>
                  ))}
               </div>
            </div>
          </div>
        )}

      </main>

      {/* Floating Action for Admin/Contact */}
      <a 
        href="tel:934764904"
        className="fixed bottom-24 right-6 lg:bottom-10 lg:right-10 w-16 h-16 bg-green-500 rounded-full shadow-2xl flex items-center justify-center text-white text-3xl hover:bg-green-600 transition-all hover:scale-110 z-50 animate-bounce"
        title="Falar no WhatsApp"
      >
        📞
      </a>
    </div>
  );
};

export default App;
