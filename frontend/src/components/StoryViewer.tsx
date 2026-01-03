import React from 'react';
import type { Character } from '../types/Character';

interface StoryViewerProps {
  character: Character;
  onRegenerate: () => void;
  onBack: () => void;
}

const StoryViewer: React.FC<StoryViewerProps> = ({ character, onRegenerate, onBack }) => {
  return (
    <div className="bg-fantasy-dark p-6 rounded-lg shadow-lg max-w-4xl mx-auto">
      <button
        onClick={onBack}
        className="mb-4 px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
      >
        ← Voltar
      </button>
      <h1 className="text-3xl font-bold text-fantasy-gold mb-4">{character.name}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <h2 className="text-xl font-semibold text-fantasy-gold mb-2">Informações Básicas</h2>
          <p>
            <strong>Raça:</strong> {character.race}
          </p>
          {character.customRaceDescription && (
            <p>
              <strong>Descrição da Raça:</strong> {character.customRaceDescription}
            </p>
          )}
          {character.age && (
            <p>
              <strong>Idade:</strong> {character.age}
            </p>
          )}
          {character.gender && (
            <p>
              <strong>Gênero:</strong> {character.gender}
            </p>
          )}
          {character.class && (
            <p>
              <strong>Classe:</strong> {character.class}
            </p>
          )}
        </div>
        <div>
          <h2 className="text-xl font-semibold text-fantasy-gold mb-2">Personalidade</h2>
          <p>
            <strong>Traços:</strong> {character.personality.traits.join(', ')}
          </p>
          <p>
            <strong>Medos:</strong> {character.personality.fears.join(', ')}
          </p>
          <p>
            <strong>Metas:</strong> {character.personality.goals.join(', ')}
          </p>
          <p>
            <strong>Defeitos:</strong> {character.personality.flaws.join(', ')}
          </p>
        </div>
      </div>
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-fantasy-gold mb-2">Estilo Narrativo</h2>
        <p>{character.narrativeStyle}</p>
      </div>
      {character.baseStory && (
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-fantasy-gold mb-2">História Base</h2>
          <p className="text-gray-300">{character.baseStory}</p>
        </div>
      )}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-fantasy-gold mb-2">História Gerada</h2>
        <div className="bg-fantasy-darker p-4 rounded text-gray-300 whitespace-pre-wrap">
          {character.generatedStory}
        </div>
      </div>
      <button
        onClick={onRegenerate}
        className="px-6 py-2 bg-fantasy-gold text-black rounded hover:bg-yellow-600"
      >
        Regenerar História
      </button>
    </div>
  );
};

export default StoryViewer;
