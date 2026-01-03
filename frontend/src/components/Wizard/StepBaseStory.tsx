import React from 'react';

interface StepBaseStoryProps {
  baseStory?: string;
  onBaseStoryChange: (story: string) => void;
  onNext: () => void;
  onPrev: () => void;
}

const StepBaseStory: React.FC<StepBaseStoryProps> = ({
  baseStory,
  onBaseStoryChange,
  onNext,
  onPrev,
}) => {
  return (
    <div className="bg-fantasy-dark p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-fantasy-gold mb-4">História Base (Opcional)</h2>
      <p className="text-gray-300 mb-4">
        Forneça uma história ou contexto inicial para guiar a geração da narrativa.
      </p>
      <textarea
        value={baseStory}
        onChange={(e) => onBaseStoryChange(e.target.value)}
        placeholder="Digite uma história base ou deixe em branco para gerar uma nova..."
        className="w-full p-3 bg-fantasy-darker text-white rounded border"
        rows={8}
      />
      <div className="flex justify-between mt-4">
        <button onClick={onPrev} className="px-6 py-2 bg-gray-600 text-white rounded">
          Anterior
        </button>
        <button onClick={onNext} className="px-6 py-2 bg-fantasy-gold text-black rounded">
          Criar Personagem
        </button>
      </div>
    </div>
  );
};

export default StepBaseStory;
