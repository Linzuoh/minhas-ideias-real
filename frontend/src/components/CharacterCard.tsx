import React from 'react';
import type { Character } from '../types/Character';

interface CharacterCardProps {
  character: Character;
  onView: () => void;
}

const CharacterCard: React.FC<CharacterCardProps> = ({ character, onView }) => {
  return (
    <div className="bg-fantasy-dark p-4 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
      <h3 className="text-xl font-bold text-fantasy-gold mb-2">{character.name}</h3>
      <p className="text-gray-300 mb-1">
        <strong>Raça:</strong> {character.race}
      </p>
      {character.class && (
        <p className="text-gray-300 mb-1">
          <strong>Classe:</strong> {character.class}
        </p>
      )}
      {character.age && (
        <p className="text-gray-300 mb-1">
          <strong>Idade:</strong> {character.age}
        </p>
      )}
      <p className="text-gray-300 mb-4 line-clamp-3">
        {character.generatedStory.substring(0, 150)}...
      </p>
      <button
        onClick={onView}
        className="w-full px-4 py-2 bg-fantasy-accent text-white rounded hover:bg-fantasy-gold hover:text-black transition-colors"
      >
        Ver Detalhes
      </button>
    </div>
  );
};

export default CharacterCard;
