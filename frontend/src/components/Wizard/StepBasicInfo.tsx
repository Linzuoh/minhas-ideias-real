import React from 'react';

interface StepBasicInfoProps {
  name: string;
  age: number | undefined;
  gender?: string;
  class?: string;
  onNameChange: (name: string) => void;
  onAgeChange: (age: number | undefined) => void;
  onGenderChange: (gender: string) => void;
  onClassChange: (className: string) => void;
  onNext: () => void;
  onPrev: () => void;
}

const genders = ['Masculino', 'Feminino', 'Não-binário', 'Outro'];
const classes = [
  'Guerreiro',
  'Mago',
  'Ladino',
  'Clérigo',
  'Bárbaro',
  'Bardo',
  'Druida',
  'Paladino',
  'Caçador',
  'Necromante',
];

const StepBasicInfo: React.FC<StepBasicInfoProps> = ({
  name,
  age,
  gender,
  class: className,
  onNameChange,
  onAgeChange,
  onGenderChange,
  onClassChange,
  onNext,
  onPrev,
}) => {
  return (
    <div className="bg-fantasy-dark p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-fantasy-gold mb-4">Informações Básicas</h2>
      <div className="mb-4">
        <label className="block text-gray-300 mb-2">Nome</label>
        <input
          type="text"
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
          className="w-full p-3 bg-fantasy-darker text-white rounded border"
          placeholder="Digite o nome do personagem"
        />
      </div>
      <div className="mb-4">
        <label className="block text-gray-300 mb-2">Idade (opcional)</label>
        <input
          type="number"
          value={age || ''}
          onChange={(e) => onAgeChange(e.target.value ? parseInt(e.target.value) : undefined)}
          className="w-full p-3 bg-fantasy-darker text-white rounded border"
          placeholder="Idade"
        />
      </div>
      <div className="mb-4">
        <label className="block text-gray-300 mb-2">Gênero (opcional)</label>
        <select
          value={gender}
          onChange={(e) => onGenderChange(e.target.value)}
          className="w-full p-3 bg-fantasy-darker text-white rounded border"
        >
          <option value="">Selecione</option>
          {genders.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>
      <div className="mb-4">
        <label className="block text-gray-300 mb-2">Classe (opcional)</label>
        <select
          value={className}
          onChange={(e) => onClassChange(e.target.value)}
          className="w-full p-3 bg-fantasy-darker text-white rounded border"
        >
          <option value="">Selecione</option>
          {classes.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      <div className="flex justify-between">
        <button onClick={onPrev} className="px-6 py-2 bg-gray-600 text-white rounded">
          Anterior
        </button>
        <button
          onClick={onNext}
          disabled={!name}
          className="px-6 py-2 bg-fantasy-gold text-black rounded disabled:opacity-50"
        >
          Próximo
        </button>
      </div>
    </div>
  );
};

export default StepBasicInfo;
