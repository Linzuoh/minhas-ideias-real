import React from 'react';

interface StepRaceProps {
  race: string;
  customRaceDescription?: string;
  onRaceChange: (race: string) => void;
  onCustomRaceChange: (description: string) => void;
  onNext: () => void;
}

const races = [
  'Humano',
  'Elfo',
  'Anão',
  'Orc',
  'Halfling',
  'Gnomo',
  'Meio-Elfo',
  'Meio-Orc',
  'Draconato',
  'Tiefling',
  'Personalizada',
];

const StepRace: React.FC<StepRaceProps> = ({
  race,
  customRaceDescription,
  onRaceChange,
  onCustomRaceChange,
  onNext,
}) => {
  return (
    <div className="bg-fantasy-dark p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-fantasy-gold mb-4">Escolha a Raça</h2>
      <div className="grid grid-cols-2 gap-4 mb-4">
        {races.map((r) => (
          <button
            key={r}
            onClick={() => onRaceChange(r)}
            className={`p-3 rounded border ${
              race === r
                ? 'bg-fantasy-accent text-white'
                : 'bg-fantasy-darker text-gray-300 hover:bg-fantasy-accent'
            }`}
          >
            {r}
          </button>
        ))}
      </div>
      {race === 'Personalizada' && (
        <textarea
          value={customRaceDescription}
          onChange={(e) => onCustomRaceChange(e.target.value)}
          placeholder="Descreva sua raça personalizada..."
          className="w-full p-3 bg-fantasy-darker text-white rounded border"
          rows={4}
        />
      )}
      <button
        onClick={onNext}
        disabled={!race || (race === 'Personalizada' && !customRaceDescription)}
        className="mt-4 px-6 py-2 bg-fantasy-gold text-black rounded disabled:opacity-50"
      >
        Próximo
      </button>
    </div>
  );
};

export default StepRace;
