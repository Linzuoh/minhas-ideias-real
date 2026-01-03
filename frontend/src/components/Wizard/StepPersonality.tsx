import React, { useState } from 'react';

interface StepPersonalityProps {
  personality: {
    traits: string[];
    fears: string[];
    goals: string[];
    flaws: string[];
  };
  onPersonalityChange: (personality: {
    traits: string[];
    fears: string[];
    goals: string[];
    flaws: string[];
  }) => void;
  onNext: () => void;
  onPrev: () => void;
}

const StepPersonality: React.FC<StepPersonalityProps> = ({
  personality,
  onPersonalityChange,
  onNext,
  onPrev,
}) => {
  const [input, setInput] = useState('');

  const addItem = (category: keyof typeof personality) => {
    if (input.trim()) {
      onPersonalityChange({
        ...personality,
        [category]: [...personality[category], input.trim()],
      });
      setInput('');
    }
  };

  const removeItem = (category: keyof typeof personality, index: number) => {
    onPersonalityChange({
      ...personality,
      [category]: personality[category].filter((_, i) => i !== index),
    });
  };

  return (
    <div className="bg-fantasy-dark p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-fantasy-gold mb-4">Personalidade</h2>
      <div className="mb-4">
        <label className="block text-gray-300 mb-2">Adicionar Traço, Medo, Meta ou Defeito</label>
        <div className="flex">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 p-3 bg-fantasy-darker text-white rounded-l border"
            placeholder="Digite um traço, medo, meta ou defeito"
          />
          <select
            onChange={(e) => addItem(e.target.value as keyof typeof personality)}
            className="p-3 bg-fantasy-accent text-white rounded-r border-l-0"
          >
            <option value="">Categoria</option>
            <option value="traits">Traço</option>
            <option value="fears">Medo</option>
            <option value="goals">Meta</option>
            <option value="flaws">Defeito</option>
          </select>
        </div>
      </div>
      {Object.entries(personality).map(([category, items]) => (
        <div key={category} className="mb-4">
          <h3 className="text-lg font-semibold text-fantasy-gold capitalize">{category}</h3>
          <ul className="list-disc list-inside text-gray-300">
            {items.map((item, index) => (
              <li key={index} className="flex justify-between items-center">
                {item}
                <button
                  onClick={() => removeItem(category as keyof typeof personality, index)}
                  className="ml-2 text-red-500 hover:text-red-700"
                >
                  Remover
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="flex justify-between">
        <button onClick={onPrev} className="px-6 py-2 bg-gray-600 text-white rounded">
          Anterior
        </button>
        <button onClick={onNext} className="px-6 py-2 bg-fantasy-gold text-black rounded">
          Próximo
        </button>
      </div>
    </div>
  );
};

export default StepPersonality;
