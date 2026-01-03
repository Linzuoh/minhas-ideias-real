import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Character } from '../types/Character';
import { apiService } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import CharacterCard from '../components/CharacterCard';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCharacters();
  }, []);

  const loadCharacters = async () => {
    try {
      const chars = await apiService.getCharacters();
      setCharacters(chars);
    } catch (error) {
      console.error('Failed to load characters:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCharacter = () => {
    navigate('/create');
  };

  const handleViewCharacter = (character: Character) => {
    navigate(`/character/${character.id}`);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-fantasy-darker text-white p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-end mb-4">
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
          >
            Sair
          </button>
        </div>
        <h1 className="text-4xl font-bold text-fantasy-gold text-center mb-8">
          Criador de Personagens e Histórias de RPG
        </h1>
        <div className="text-center mb-8">
          <button
            onClick={handleCreateCharacter}
            className="px-8 py-4 bg-fantasy-gold text-black text-xl font-bold rounded-lg hover:bg-yellow-600 transition-colors"
          >
            Criar Novo Personagem
          </button>
        </div>
        <h2 className="text-2xl font-semibold text-fantasy-gold mb-4">Personagens Criados</h2>
        {loading ? (
          <p className="text-center text-gray-400">Carregando...</p>
        ) : characters.length === 0 ? (
          <p className="text-center text-gray-400">Nenhum personagem criado ainda.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {characters.map((character) => (
              <CharacterCard
                key={character.id}
                character={character}
                onView={() => handleViewCharacter(character)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
