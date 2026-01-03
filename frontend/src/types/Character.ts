export interface Character {
  id?: string;
  name: string;
  race: string;
  customRaceDescription?: string;
  age?: number;
  gender?: string;
  class?: string;
  personality: {
    traits: string[];
    fears: string[];
    goals: string[];
    flaws: string[];
  };
  narrativeStyle: string;
  baseStory?: string;
  generatedStory: string;
  createdAt?: Date;
}

export interface CreateCharacterRequest {
  name: string;
  race: string;
  customRaceDescription?: string;
  age?: number;
  gender?: string;
  class?: string;
  personality: {
    traits: string[];
    fears: string[];
    goals: string[];
    flaws: string[];
  };
  narrativeStyle: string;
  baseStory?: string;
}

export interface CreateCharacterResponse {
  character: Character;
}
