import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { Character } from '../types/Character';
import { apiService } from '../services/api';
import StoryViewer from '../components/StoryViewer';

const CharacterResult: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState(true);
  const [regenerating, setRegenerating] = useState(false);

  const loadCharacter = useCallback(
    async (characterId: number) => {
      try {
        const char = await apiService.getCharacter(characterId.toString());
        setCharacter(char);
      } catch (error) {
        console.error('Failed to load character:', error);
        navigate('/');
      } finally {
        setLoading(false);
      }
    },
    [navigate]
  );

  useEffect(() => {
    if (id) {
      loadCharacter(parseInt(id));
    }
  }, [id, loadCharacter]);

  const handleRegenerate = async () => {
    if (!character?.id) return;
    setRegenerating(true);
    try {
      await apiService.regenerateStory(character.id);
      // Reload character
      loadCharacter(parseInt(character.id));
    } catch (error) {
      console.error('Failed to regenerate story:', error);
      alert('Erro ao regenerar história.');
    } finally {
      setRegenerating(false);
    }
  };

  const handleBack = () => {
    navigate('/');
  };

  if (loading) {
    return <div className="min-h-screen bg-fantasy-darker text-white p-8">Carregando...</div>;
  }

  if (!character) {
    return (
      <div className="min-h-screen bg-fantasy-darker text-white p-8">
        Personagem não encontrado.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-fantasy-darker text-white p-8">
      <StoryViewer character={character} onRegenerate={handleRegenerate} onBack={handleBack} />
      {regenerating && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-fantasy-dark p-6 rounded-lg">
            <p className="text-xl">Regenerando história...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CharacterResult;
