
import React, { useState } from 'react';
import { WORKOUT_DATA } from './constants';
import { Training, Exercise } from './types';
import { ExerciseCard } from './components/ExerciseCard';
import { HelpModal } from './components/HelpModal';

const App: React.FC = () => {
  const [selectedTrainingId, setSelectedTrainingId] = useState<'A' | 'B' | 'C' | 'D'>('A');
  const [activeHelp, setActiveHelp] = useState<Exercise | null>(null);

  const selectedTraining = WORKOUT_DATA.find(t => t.id === selectedTrainingId)!;

  return (
    <div className="min-h-screen pb-20">
      {/* Header Acessível */}
      <header className="bg-slate-900 text-white p-6 shadow-2xl sticky top-0 z-40 border-b-4 border-blue-500">
        <div className="max-w-4xl mx-auto flex flex-col gap-2">
          <h1 className="text-4xl font-black uppercase tracking-tighter text-blue-400">
            Minha Ficha
          </h1>
          <p className="text-xl font-bold text-slate-400">
            Siga os exercícios com calma e beba água!
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 md:p-8">
        {/* Navegação de Treinos - Botões Grandes */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {WORKOUT_DATA.map((t) => (
            <button
              key={t.id}
              onClick={() => setSelectedTrainingId(t.id)}
              className={`
                relative py-8 px-2 rounded-3xl transition-all border-b-8
                flex flex-col items-center justify-center gap-2
                ${selectedTrainingId === t.id 
                  ? `${t.color} text-white border-slate-800 scale-105 shadow-2xl z-10` 
                  : 'bg-white text-slate-400 border-slate-200 hover:bg-slate-50'
                }
              `}
              aria-label={`Ver ${t.title}`}
            >
              <span className="text-4xl font-black">{t.title}</span>
              {selectedTrainingId === t.id && (
                <div className="absolute -top-3 -right-3 bg-yellow-400 text-slate-900 w-10 h-10 rounded-full flex items-center justify-center text-2xl shadow-lg animate-bounce">
                  ⭐
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Título do Treino Selecionado */}
        <div className={`mb-10 p-8 rounded-3xl text-white shadow-xl ${selectedTraining.color}`}>
          <h2 className="text-5xl font-black uppercase mb-2">
            {selectedTraining.title}
          </h2>
          <p className="text-3xl font-bold opacity-90">
            {selectedTraining.subtitle}
          </p>
        </div>

        {/* Lista de Exercícios */}
        <div className="space-y-8">
          {selectedTraining.exercises.map((ex) => (
            <ExerciseCard 
              key={ex.id} 
              exercise={ex} 
              onShowHelp={setActiveHelp} 
            />
          ))}
        </div>

        {/* Mensagem de Fim */}
        <div className="mt-12 text-center p-10 bg-green-100 border-4 border-dashed border-green-500 rounded-3xl">
          <span className="text-7xl block mb-4">🏆</span>
          <h3 className="text-3xl font-black text-green-800 uppercase mb-2">Parabéns pelo treino!</h3>
          <p className="text-xl font-bold text-green-700">Você está cuidando muito bem da sua saúde.</p>
        </div>
      </main>

      {/* Modal de Ajuda */}
      {activeHelp && (
        <HelpModal 
          exercise={activeHelp} 
          onClose={() => setActiveHelp(null)} 
        />
      )}

      {/* Footer com lembrete sempre visível */}
      <footer className="fixed bottom-0 left-0 right-0 bg-slate-900 text-white py-4 px-6 text-center border-t-4 border-yellow-500 z-30">
        <p className="text-lg font-bold">
          Dúvidas? Chame um professor da academia! 🙋‍♂️
        </p>
      </footer>
    </div>
  );
};

export default App;
