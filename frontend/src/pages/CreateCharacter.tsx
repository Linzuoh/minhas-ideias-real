import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { CreateCharacterRequest, Character } from '../types/Character';
import { apiService } from '../services/api';
import StepRace from '../components/Wizard/StepRace';
import StepBasicInfo from '../components/Wizard/StepBasicInfo';
import StepPersonality from '../components/Wizard/StepPersonality';
import StepNarrativeStyle from '../components/Wizard/StepNarrativeStyle';
import StepBaseStory from '../components/Wizard/StepBaseStory';

interface CreateCharacterProps {
  onCharacterCreated?: (character: Character) => void;
  onBack?: () => void;
}

const CreateCharacter: React.FC<CreateCharacterProps> = ({ onCharacterCreated, onBack }) => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [characterData, setCharacterData] = useState<CreateCharacterRequest>({
    name: '',
    race: '',
    customRaceDescription: '',
    age: undefined,
    gender: '',
    class: '',
    personality: {
      traits: [],
      fears: [],
      goals: [],
      flaws: [],
    },
    narrativeStyle: '',
    baseStory: '',
  });

  const handleCreate = async () => {
    setLoading(true);
    try {
      const response = await apiService.createCharacter(characterData);
      if (onCharacterCreated) {
        onCharacterCreated(response.character);
      } else {
        navigate(`/character/${response.character.id}`);
      }
    } catch (error) {
      console.error('Failed to create character:', error);
      alert('Erro ao criar personagem. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    <StepRace
      key="race"
      race={characterData.race}
      customRaceDescription={characterData.customRaceDescription || ''}
      onRaceChange={(race) => setCharacterData({ ...characterData, race })}
      onCustomRaceChange={(desc) =>
        setCharacterData({ ...characterData, customRaceDescription: desc })
      }
      onNext={() => setCurrentStep(1)}
    />,
    <StepBasicInfo
      key="basic"
      name={characterData.name}
      age={characterData.age}
      gender={characterData.gender || ''}
      class={characterData.class || ''}
      onNameChange={(name) => setCharacterData({ ...characterData, name })}
      onAgeChange={(age) => setCharacterData({ ...characterData, age })}
      onGenderChange={(gender) => setCharacterData({ ...characterData, gender })}
      onClassChange={(className) => setCharacterData({ ...characterData, class: className })}
      onNext={() => setCurrentStep(2)}
      onPrev={() => setCurrentStep(0)}
    />,
    <StepPersonality
      key="personality"
      personality={characterData.personality}
      onPersonalityChange={(personality) => setCharacterData({ ...characterData, personality })}
      onNext={() => setCurrentStep(3)}
      onPrev={() => setCurrentStep(1)}
    />,
    <StepNarrativeStyle
      key="style"
      narrativeStyle={characterData.narrativeStyle}
      onNarrativeStyleChange={(style) =>
        setCharacterData({ ...characterData, narrativeStyle: style })
      }
      onNext={() => setCurrentStep(4)}
      onPrev={() => setCurrentStep(2)}
    />,
    <StepBaseStory
      key="story"
      baseStory={characterData.baseStory || ''}
      onBaseStoryChange={(story) => setCharacterData({ ...characterData, baseStory: story })}
      onNext={handleCreate}
      onPrev={() => setCurrentStep(3)}
    />,
  ];

  return (
    <div className="min-h-screen bg-fantasy-darker text-white p-8">
      <div className="max-w-2xl mx-auto">
        <button
          onClick={onBack || (() => navigate('/'))}
          className="mb-4 px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
        >
          ← Voltar
        </button>
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  index <= currentStep ? 'bg-fantasy-gold text-black' : 'bg-gray-600 text-white'
                }`}
              >
                {index + 1}
              </div>
            ))}
          </div>
          <div className="w-full bg-gray-600 rounded-full h-2">
            <div
              className="bg-fantasy-gold h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            ></div>
          </div>
        </div>
        {loading ? (
          <div className="text-center">
            <p className="text-xl">Criando personagem...</p>
          </div>
        ) : (
          steps[currentStep]
        )}
      </div>
    </div>
  );
};

export default CreateCharacter;
