import React from 'react';

interface StepNarrativeStyleProps {
  narrativeStyle: string;
  onNarrativeStyleChange: (style: string) => void;
  onNext: () => void;
  onPrev: () => void;
}

const styles = [
  { value: 'epic', label: 'Épico', description: 'Histórias grandiosas, heróis lendários' },
  { value: 'dark', label: 'Sombrio', description: 'Temas sombrios, intriga e traição' },
  {
    value: 'fantasy',
    label: 'Fantasia Clássica',
    description: 'Mundos mágicos, aventuras tradicionais',
  },
  {
    value: 'modern',
    label: 'Moderno',
    description: 'Elementos contemporâneos em mundos fantásticos',
  },
  { value: 'lyrical', label: 'Lírico', description: 'Linguagem poética e descritiva' },
  { value: 'gritty', label: 'Realista', description: 'Foco em detalhes mundanos e consequências' },
];

const StepNarrativeStyle: React.FC<StepNarrativeStyleProps> = ({
  narrativeStyle,
  onNarrativeStyleChange,
  onNext,
  onPrev,
}) => {
  return (
    <div className="bg-fantasy-dark p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-fantasy-gold mb-4">Estilo Narrativo</h2>
      <p className="text-gray-300 mb-4">Escolha o tom e estilo da história gerada.</p>
      <div className="grid grid-cols-1 gap-4 mb-4">
        {styles.map((style) => (
          <button
            key={style.value}
            onClick={() => onNarrativeStyleChange(style.value)}
            className={`p-4 rounded border text-left ${
              narrativeStyle === style.value
                ? 'bg-fantasy-accent text-white'
                : 'bg-fantasy-darker text-gray-300 hover:bg-fantasy-accent'
            }`}
          >
            <h3 className="font-semibold">{style.label}</h3>
            <p className="text-sm">{style.description}</p>
          </button>
        ))}
      </div>
      <div className="flex justify-between">
        <button onClick={onPrev} className="px-6 py-2 bg-gray-600 text-white rounded">
          Anterior
        </button>
        <button
          onClick={onNext}
          disabled={!narrativeStyle}
          className="px-6 py-2 bg-fantasy-gold text-black rounded disabled:opacity-50"
        >
          Próximo
        </button>
      </div>
    </div>
  );
};

export default StepNarrativeStyle;
