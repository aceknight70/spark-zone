


export enum Page {
    Explore,
    Workshop,
    Home,
    Messenger,
    Profile,
    Party,
}

// --- Generic App Data ---

export interface TrendingItem {
  id: number;
  type: 'Story' | 'World';
  title: string;
  author: string;
  authorId: number;
  imageUrl: string;
  engagementScore: number;
}

export interface DiscoverableItem {
  id: number;
  type: 'Character' | 'World' | 'Story' | 'RP Card';
  title: string;
  author: string;
  authorId: number;
  imageUrl: string;
  popularityScore?: number;
}


// --- User & Creation Data ---

export interface User {
    id: number;
    name: string;
    avatarUrl: string;
    bio?: string;
    bannerUrl?: string;
    pronouns?: string;
    characterTags?: string[];
    followingIds?: number[];
}

export interface UserCreation {
  id: number;
  type: 'Character' | 'World' | 'Story' | 'AI Character' | 'Meme' | 'RP Card';
  name: string;
  imageUrl: string;
  status: 'Draft' | 'Published' | 'Active';
  authorId: number;
}

export interface CharacterConnection {
    characterId: number;
    relationship: string;
    description?: string;
}

export interface Character extends UserCreation {
    type: 'Character' | 'AI Character';
    epithet: string;
    tagline: string;
    archetypeTags: string[];
    // --- Phase 2: Blueprint ---
    appearance?: string;
    physicalDetails?: {
        [key: string]: string; // e.g., "Age": "28", "Height": "6'1\""
    };
    personality?: {
        description: string;
        traits: {
            name: string;
            value: number; // A value from 0-100 for the slider
            labels: [string, string]; // e.g., ["Introverted", "Extroverted"]
        }[];
        quirks: string[];
    };
    backstory?: string;
    abilities?: {
        name: string;
        description: string;
    }[];
    // --- Phase 3: Gallery ---
    gallery?: {
        images?: string[];
        themeSongUrl?: string;
    };
    // --- Phase 4: Connections ---
    connections?: CharacterConnection[];
}

// --- Story Data ---
export interface Chapter {
    id: number;
    title: string;
    content: string;
    status: 'Draft' | 'Published';
}

export interface StoryCharacter {
    characterId: number;
    role: string; // e.g., "Protagonist", "Antagonist"
}

export interface LoreEntry {
    id: number;
    category: 'Location' | 'Item' | 'Concept';
    name: string;
    description: string;
}

export type CodexItem = 
    | { type: 'character'; data: Character }
    | { type: 'lore'; data: LoreEntry };


export interface Story extends UserCreation {
    type: 'Story';
    synopsis: string;
    genreTags: string[];
    mainCharacterIds: number[];
    chapters: Chapter[];
    cast: StoryCharacter[];
    lorebook: LoreEntry[];
    coAuthorIds?: number[];
}


// --- Messenger Data ---

export interface Message {
    id: number;
    text: string;
    timestamp: string;
    senderId: number;
    character?: UserCreation; // For RP messages
}

export interface Conversation {
    id: number;
    participant: User;
    messages: Message[];
    unreadCount?: number;
}


// --- World Data ---

export interface GroupMessage {
    id: number;
    text: string;
    timestamp: string;
    sender: WorldMember;
    character?: UserCreation; // For RP messages
}

export interface WorldLocation {
    id: number;
    name: string;
    description: string;
    messages: GroupMessage[];
    imageUrl?: string;
}

export interface WorldMember extends User {
    role: string;
}

export type WorldLoreCategory = 'Location' | 'Faction' | 'Item' | 'Character' | 'Event' | 'Concept';

export interface WorldLoreEntry {
    id: number;
    category: WorldLoreCategory;
    name: string;
    description: string;
    imageUrl?: string;
}

export interface World {
    id: number;
    name: string;
    author: string;
    authorId: number;
    imageUrl: string;
    bannerUrl: string;
    tagline: string;
    synopsis: string;
    genreTags: string[];
    lorebook: WorldLoreEntry[];
    rules: string;
    members: WorldMember[];
    locations: {
        category: string;
        channels: WorldLocation[];
    }[];
}

// --- Party Data ---

export interface DiceRoll {
    command: string;
    rolls: number[];
    modifier: number;
    total: number;
}

export interface PartyMessage {
    id: number;
    text: string;
    timestamp: string;
    sender: PartyMember;
    character?: UserCreation;
    roll?: DiceRoll;
}

export interface PartyMember extends User {
    isHost: boolean;
}

export interface Party {
    id: number;
    name: string;
    description: string;
    imageUrl: string;
    hostId: number;
    isPublic: boolean;
    members: PartyMember[];
    chat: PartyMessage[];
    stage: {
        mode: 'social' | 'theatre' | 'tabletop' | 'live';
        social?: {
            sharedImages: string[];
            musicUrl?: string;
        };
        theatre?: {
            videoUrl: string;
            // In a real app, this would be synced via websockets
            isPlaying: boolean;
            progress: number;
        };
        tabletop?: {
            mapUrl: string | null;
            pinnedCharacterIds: number[];
        };
        live?: {};
    };
    // --- RP Card Fields ---
    rpFormat?: '1x1' | 'Group' | 'Open';
    genreTags?: string[];
    rules?: string;
    castingCall?: string[];
}

// --- Home Feed Data ---

export interface Comment {
    id: number;
    postId: number;
    author: User;
    character?: UserCreation; // For IC comments
    timestamp: string;
    content: string;
    sparks: number;
    sparkedBy: number[];
}

export interface Post {
    id: number;
    author: User;
    character?: UserCreation;
    timestamp: string;
    content: string;
    sparks: number;
    sparkedBy: number[];
    comments: number;
}

export interface MemeTemplate {
  id: string;
  name: string;
  imageUrl: string;
}