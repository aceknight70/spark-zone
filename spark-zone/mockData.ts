


import { 
  TrendingItem, 
  DiscoverableItem, 
  User, 
  Message, 
  Conversation,
  World,
  WorldMember,
  UserCreation,
  Character,
  Story,
  Party,
  PartyMember,
  Post,
  Comment,
  MemeTemplate,
} from './types';


export const trendingData: TrendingItem[] = [
  {
    id: 1,
    type: 'World',
    title: 'The Neon City of Aethel',
    author: 'CyberBard',
    authorId: 104,
    imageUrl: 'https://images.unsplash.com/photo-1526723873392-4415f3d45547?q=80&w=800&auto.format&fit=crop',
    engagementScore: 985,
  },
  {
    id: 2,
    type: 'Story',
    title: 'Chronicles of the Last Dragon',
    author: 'Loremaster',
    authorId: 103,
    imageUrl: 'https://images.unsplash.com/photo-1549608276-578672d545f9?q=80&w=800&auto=format&fit=crop',
    engagementScore: 1240,
  },
  // ... other trending data
];


export const initialUserCreations: UserCreation[] = [
    {
        id: 1,
        type: 'Character',
        name: 'Kaelen',
        imageUrl: 'https://images.unsplash.com/photo-1531259653400-3f40f2d45a33?q=80&w=800&auto.format&fit=crop',
        status: 'Published',
        authorId: 100,
    },
    {
        id: 4,
        type: 'Character',
        name: 'Lyra',
        imageUrl: 'https://images.unsplash.com/photo-1598142124413-5561a1d29302?q=80&w=800&auto.format&fit=crop',
        status: 'Published',
        authorId: 100,
    },
    // ... other user creations
    {
        id: 2,
        type: 'World',
        name: 'Aethelgard',
        imageUrl: 'https://images.unsplash.com/photo-1447433589629-8a82f384f6a6?q=80&w=800&auto.format&fit=crop',
        status: 'Published',
        authorId: 100,
    },
    {
        id: 3,
        type: 'Story',
        name: 'The Serpent\'s Heir',
        imageUrl: 'https://images.unsplash.com/photo-1608661476389-9881387d75a8?q=80&w=800&auto.format&fit=crop',
        status: 'Published',
        authorId: 100,
    },
     {
        id: 5,
        type: 'World',
        name: 'The Clockwork City of Cogsworth',
        imageUrl: 'https://images.unsplash.com/photo-1496464643326-b252093fee6b?q=80&w=800&auto.format&fit=crop',
        status: 'Draft',
        authorId: 100,
    },
    {
        id: 6,
        type: 'Character',
        name: 'Grak',
        imageUrl: 'https://images.unsplash.com/photo-1618331525009-a1d293026315?q=80&w=800&auto.format&fit=crop',
        status: 'Published',
        authorId: 100,
    },
    {
        id: 7,
        type: 'AI Character',
        name: 'Nexus-7',
        imageUrl: 'https://images.unsplash.com/photo-1589254065909-b7086229d08c?q=80&w=800&auto.format&fit=crop',
        status: 'Published',
        authorId: 100,
    },
    {
        id: 8,
        type: 'Meme',
        name: 'When the DM crits',
        imageUrl: 'https://images.unsplash.com/photo-1516116216624-53e697320f64?q=80&w=800&auto.format&fit=crop',
        status: 'Published',
        authorId: 100,
    },
    {
        id: 9,
        type: 'RP Card',
        name: 'The Midnight Tavern',
        imageUrl: 'https://images.unsplash.com/photo-1549608276-578672d545f9?q=80&w=800&auto.format&fit=crop',
        status: 'Active',
        authorId: 100,
    },
     {
        id: 10,
        type: 'AI Character',
        name: 'Seraphina',
        imageUrl: 'https://images.unsplash.com/photo-1694750948943-fbb27e7a5924?q=80&w=800&auto.format&fit=crop',
        status: 'Draft',
        authorId: 100,
    },
    {
        id: 104,
        type: 'RP Card',
        name: 'The Starlight Gala',
        imageUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=800&auto.format&fit=crop',
        status: 'Active',
        authorId: 108,
    },
];

export const characters: Character[] = [
    {
        id: 1,
        type: 'Character',
        name: 'Kaelen',
        authorId: 100,
        epithet: 'the Shadow Rogue',
        tagline: 'A rogue who trusts his daggers more than people.',
        archetypeTags: ['Rogue', 'Anti-Hero', 'Fantasy', 'Assassin'],
        imageUrl: 'https://images.unsplash.com/photo-1531259653400-3f40f2d45a33?q=80&w=800&auto.format&fit=crop',
        status: 'Published',
        // Phase 2 Data
        appearance: "Kaelen has sharp, angular features, often half-hidden by the shadow of a hood. His eyes are a piercing grey, missing nothing. A faint, jagged scar runs down his left cheek, a relic from a job gone wrong. He moves with a fluid, predatory grace, his lean frame belying the strength in his limbs.",
        physicalDetails: {
            "Age": "28",
            "Height": "6'1\"",
            "Build": "Lean & Agile",
            "Eyes": "Storm Grey",
            "Hair": "Black, short-cropped"
        },
        personality: {
            description: "Pragmatic and cynical, Kaelen's loyalty is hard-won and fiercely guarded. He projects an aura of detached professionalism, but beneath it lies a dry, sardonic wit and a surprising depth of character.",
            traits: [
                { name: 'Morality', value: 30, labels: ['Selfless', 'Selfish'] },
                { name: 'Attitude', value: 80, labels: ['Optimistic', 'Cynical'] },
                { name: 'Logic', value: 25, labels: ['Emotional', 'Stoic'] },
                { name: 'Approach', value: 75, labels: ['Cautious', 'Reckless'] }
            ],
            quirks: ["Taps fingers when impatient", "Always sits with his back to a wall", "Collects antique coins"]
        },
        backstory: "Orphaned on the merciless streets of a sprawling metropolis, Kaelen learned from a young age that survival was a currency earned through cunning and silence. He was taken in by the Onyx Hand, a guild of thieves and assassins, where his natural talents for stealth and subterfuge were honed to a razor's edge. He now works as a freelancer, taking on contracts that others deem impossible, all while searching for clues about the parents he never knew.",
        abilities: [
            { name: "Shadowmeld", description: "The ability to become nearly invisible in dim light or shadow, making him an expert infiltrator." },
            { name: "Blade Whisper", description: "An uncanny proficiency with daggers, both in combat and for precision tasks like lockpicking." },
            { name: "Street's Intuition", description: "An innate sense of a city's rhythm, allowing him to navigate complex urban environments and anticipate danger." }
        ],
        gallery: {
            themeSongUrl: 'https://www.youtube.com/embed/j_fAGcT5m8U',
            images: [
                'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800&auto.format&fit=crop',
                'https://images.unsplash.com/photo-1488472288543-65b844397fa1?q=80&w=800&auto.format&fit=crop',
                'https://images.unsplash.com/photo-1529511582239-ea952a22877a?q=80&w=800&auto.format&fit=crop',
                'https://images.unsplash.com/photo-1617551016112-24b83ea3604b?q=80&w=800&auto.format&fit=crop',
            ]
        },
        connections: [
            { characterId: 4, relationship: 'Rival', description: 'A tense, unspoken competition.' },
            { characterId: 6, relationship: 'Uneasy Ally', description: 'Hired for a job in the northern wastes.' },
        ]
    },
    {
        id: 4,
        type: 'Character',
        name: 'Lyra',
        authorId: 101,
        epithet: 'the Starlight Sorceress',
        tagline: 'Weaving fate with threads of cosmic light.',
        archetypeTags: ['Mage', 'Hero', 'Fantasy', 'Cosmic'],
        imageUrl: 'https://images.unsplash.com/photo-1598142124413-5561a1d29302?q=80&w=800&auto.format&fit=crop',
        status: 'Published',
    },
    {
        id: 6,
        type: 'Character',
        name: 'Grak',
        authorId: 100,
        epithet: 'the Mountainheart',
        tagline: 'My axe speaks louder than words.',
        archetypeTags: ['Warrior', 'Barbarian', 'Fantasy'],
        imageUrl: 'https://images.unsplash.com/photo-1618331525009-a1d293026315?q=80&w=800&auto.format&fit=crop',
        status: 'Published',
    },
    {
        id: 7,
        type: 'AI Character',
        name: 'Nexus-7',
        authorId: 100,
        epithet: 'the Last Archivist',
        tagline: 'Query accepted. Processing... all of reality.',
        archetypeTags: ['AI', 'Sci-Fi', 'Android'],
        imageUrl: 'https://images.unsplash.com/photo-1589254065909-b7086229d08c?q=80&w=800&auto.format&fit=crop',
        status: 'Published',
    }
];

export const allCharacters = characters; // Helper export


// --- Discoverable Content Data ---

export const discoverableItems: DiscoverableItem[] = [
    { id: 101, type: 'World', title: 'Valoria: The Sunken Kingdom', author: 'AquaMyth', authorId: 105, imageUrl: 'https://images.unsplash.com/photo-1530041539828-114de6694716?q=80&w=800&auto.format&fit=crop', popularityScore: 1500 },
    { id: 102, type: 'Story', title: 'The Golem of Granite Deep', author: 'StoneScribe', authorId: 106, imageUrl: 'https://images.unsplash.com/photo-1615592533992-3a3951f2d224?q=80&w=800&auto.format&fit=crop', popularityScore: 950 },
    { id: 103, type: 'Character', title: 'Fenrir, the Frost-Bound', author: 'WinterWarden', authorId: 107, imageUrl: 'https://images.unsplash.com/photo-1563482316975-1a3b1a7ea353?q=80&w=800&auto=format&fit=crop', popularityScore: 1100 },
    { id: 104, type: 'RP Card', title: 'The Starlight Gala (Open RP)', author: 'EventHost', authorId: 108, imageUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=800&auto.format&fit=crop', popularityScore: 2200 },
    { id: 2, type: 'World', title: 'Aethelgard', author: 'SparkUser', authorId: 100, imageUrl: 'https://images.unsplash.com/photo-1447433589629-8a82f384f6a6?q=80&w=800&auto.format&fit=crop', popularityScore: 1800 },
    { id: 1, type: 'Character', title: 'Kaelen', author: 'SparkUser', authorId: 100, imageUrl: 'https://images.unsplash.com/photo-1531259653400-3f40f2d45a33?q=80&w=800&auto.format&fit=crop', popularityScore: 1300 },
    { id: 3, type: 'Story', title: 'The Serpent\'s Heir', author: 'SparkUser', authorId: 100, imageUrl: 'https://images.unsplash.com/photo-1608661476389-9881387d75a8?q=80&w=800&auto.format&fit=crop', popularityScore: 1600 },
    { id: 108, type: 'RP Card', title: 'The Bounty Hunter\'s Board', author: 'GuildMaster', authorId: 109, imageUrl: 'https://images.unsplash.com/photo-1568632162489-c4a03463e262?q=80&w=800&auto.format&fit=crop', popularityScore: 1950 },
];


// --- Messenger Data ---

export const currentUser: User = {
    id: 100,
    name: 'SparkUser',
    avatarUrl: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=200&auto=format&fit=crop',
    bio: 'A storyteller weaving tales in the digital cosmos. Creator of Aethelgard. Lover of neon and nostalgia.',
    bannerUrl: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=1200&auto.format&fit=crop',
    pronouns: 'they/them',
    characterTags: ['Fantasy', 'Sci-Fi', 'Adventurer'],
    followingIds: [101, 103], // Following AriaNightwind and Loremaster
};

const otherUser1: User = {
    id: 101,
    name: 'AriaNightwind',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop'
};

const otherUser2: User = {
    id: 102,
    name: 'RonanSteel',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'
};

const otherUser3: User = {
    id: 103,
    name: 'Loremaster',
    avatarUrl: 'https://images.unsplash.com/photo-1521119989659-a83eee488004?q=80&w=200&auto=format&fit=crop'
};

const userCyberBard: User = { id: 104, name: 'CyberBard', avatarUrl: 'https://images.unsplash.com/photo-1557862921-37829c790f19?q=80&w=200&auto=format&fit=crop' };
const userAquaMyth: User = { id: 105, name: 'AquaMyth', avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop' };
const userStoneScribe: User = { id: 106, name: 'StoneScribe', avatarUrl: 'https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?q=80&w=200&auto=format&fit=crop' };
const userWinterWarden: User = { id: 107, name: 'WinterWarden', avatarUrl: 'https://images.unsplash.com/photo-1530785602389-07594beb8b73?q=80&w=200&auto=format&fit=crop' };
const userEventHost: User = { id: 108, name: 'EventHost', avatarUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=200&auto=format&fit=crop' };
const userGuildMaster: User = { id: 109, name: 'GuildMaster', avatarUrl: 'https://images.unsplash.com/photo-1566753323558-f4e0952af115?q=80&w=200&auto=format&fit=crop' };

export const allUsers: User[] = [currentUser, otherUser1, otherUser2, otherUser3, userCyberBard, userAquaMyth, userStoneScribe, userWinterWarden, userEventHost, userGuildMaster];

export const conversations: Conversation[] = [
    {
        id: 1,
        participant: otherUser1,
        unreadCount: 2,
        messages: [
            { id: 1, text: 'Hey! Did you see the new world someone posted? Aethelgard looks amazing.', timestamp: '10:30 AM', senderId: 101 },
            { id: 2, text: 'Oh yeah, I was just checking it out. The lore is so deep!', timestamp: '10:31 AM', senderId: 100 },
            { 
                id: 3, 
                text: 'My character would fit perfectly there. The shadows of the neon city call to me.', 
                timestamp: '10:32 AM', 
                senderId: 100,
                character: initialUserCreations.find(c => c.name === 'Kaelen')
            },
            { id: 4, text: 'Haha, perfect! We should totally do a one-shot there sometime.', timestamp: '10:33 AM', senderId: 101 },
        ]
    },
    {
        id: 2,
        participant: otherUser2,
        unreadCount: 0,
        messages: [
            { id: 5, text: 'Ready for our session tonight?', timestamp: 'Yesterday', senderId: 102 },
            { id: 6, text: 'Absolutely. Grak is ready to smash some things.', timestamp: 'Yesterday', senderId: 100 },
        ]
    }
];

// --- World Data ---
const worldMember1: WorldMember = { ...currentUser, role: 'Creator' };
const worldMember2: WorldMember = { ...otherUser1, role: 'Member' };
const worldMember3: WorldMember = { ...otherUser2, role: 'Member' };


export const worlds: World[] = [
    {
        id: 2,
        name: 'Aethelgard',
        author: 'SparkUser',
        authorId: 100,
        imageUrl: 'https://images.unsplash.com/photo-1447433589629-8a82f384f6a6?q=80&w=800&auto.format&fit=crop',
        bannerUrl: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=1200&auto.format&fit=crop',
        tagline: 'Neon-drenched streets, corporate intrigue, and ancient mysteries.',
        synopsis: 'A sprawling cyberpunk city where magic and technology collide. A war for the city\'s soul is brewing between tech-giants, mystical syndicates, and forgotten spirits.',
        genreTags: ['Cyberpunk', 'Fantasy', 'Sci-Fi', 'Dystopian'],
        lorebook: [
            { id: 1, category: 'Concept', name: 'Magic & Tech Collision', description: 'In Aethelgard, magic is not an ancient art but a raw, chaotic force that has re-emerged, intertwining with the city\'s advanced technology. Mages hack reality itself, while corporations attempt to quantify and control the arcane.' },
            { id: 2, category: 'Faction', name: 'The Tech-Giants', description: 'Megacorporations like OmniCorp and Cygnus Solutions rule from monolithic towers, viewing magic as a resource to be exploited. They employ heavily augmented enforcers and cutting-edge surveillance.' },
            { id: 3, category: 'Faction', name: 'Mystical Syndicates', description: 'Operating from the shadows of the Undercity, syndicates like the Serpent Cult and the Glitch Witches treat magic with reverence and guard its secrets fiercely, often clashing with corporate interests.' },
            { id: 4, category: 'Location', name: 'The Undercity', description: 'A labyrinth of forgotten tunnels, repurposed subway systems, and hidden communities beneath the gleaming surface of Aethelgard. It is the heart of the city\'s black market and counter-culture.' }
        ],
        rules: "1. Respect all players. 2. No god-modding. 3. OOC chat in parentheses. 4. Have fun!",
        members: [worldMember1, worldMember2, worldMember3],
        locations: [
            {
                category: "DOWNTOWN DISTRICT",
                channels: [
                    { 
                        id: 201, 
                        name: "The Neon Spire Plaza", 
                        description: "The bustling heart of the city.",
                        imageUrl: 'https://images.unsplash.com/photo-1549558549-475fe4c34565?q=80&w=1200&auto.format&fit=crop',
                        messages: [
                            { id: 1, text: "The holographic ads flicker, casting a rainbow of colors on the rain-slicked pavement. The air is thick with the smell of ozone and street food.", timestamp: "8:01 PM", sender: worldMember1, character: initialUserCreations.find(c => c.name === 'Kaelen') },
                             { id: 2, text: "Aria scans the crowd, her cybernetic eyes glowing faintly. She's looking for a contact, a whisper of a lead.", timestamp: "8:02 PM", sender: worldMember2 },
                        ]
                    },
                    { id: 202, name: "The Glitching Mug Tavern", description: "A shady bar for shadier people.", messages: [], imageUrl: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1200&auto.format&fit=crop' }
                ]
            },
            {
                category: "THE UNDERCITY",
                channels: [
                    { id: 203, name: "Synth-Alley Market", description: "Black market tech and illegal spells.", messages: [] },
                    { id: 204, name: "The Server Catacombs", description: "Ancient, forgotten data vaults.", messages: [] }
                ]
            }
        ]
    },
    {
        id: 101,
        name: 'Valoria: The Sunken Kingdom',
        author: 'AquaMyth',
        authorId: 105,
        imageUrl: 'https://images.unsplash.com/photo-1530041539828-114de6694716?q=80&w=800&auto.format&fit=crop',
        bannerUrl: 'https://images.unsplash.com/photo-1599008633845-93e3c6c84a0c?q=80&w=1200&auto.format&fit=crop',
        tagline: 'Secrets lie beneath the waves.',
        synopsis: 'A once-great coastal kingdom, now lost to the depths. Coral-encrusted towers and mysterious aquatic life now populate its silent streets.',
        genreTags: ['Fantasy', 'Underwater', 'Adventure', 'Mystery'],
        lorebook: [
             { id: 5, category: 'Concept', name: 'The Sinking', description: 'Legend says Valoria was sunk by a vengeful sea god, but explorers whisper of advanced hydraulic technology that went catastrophically wrong, causing the entire kingdom to slide into the abyss.' },
             { id: 6, category: 'Faction', name: 'The Abyssal Guard', description: 'Ghostly descendants of the last Valorian citizens, they now guard the sunken ruins against intruders, their forms warped by deep-sea magic.' },
        ],
        rules: "1. Aquatic or magically-adapted characters recommended. 2. Beware the abyssal creatures. 3. All treasure found must be reported to the Guild.",
        members: [worldMember2],
        locations: [
            {
                category: "THE SUNKEN PLAZA",
                channels: [
                    { 
                        id: 301, 
                        name: "The Pearl Throne", 
                        description: "The ancient seat of Valorian power, now eerily silent.",
                        imageUrl: 'https://images.unsplash.com/photo-1595032791338-e5a315023a07?q=80&w=1200&auto.format&fit=crop',
                        messages: []
                    },
                    { id: 302, name: "The Coral Gardens", description: "Bioluminescent flora cast an otherworldly glow.", messages: [] }
                ]
            }
        ]
    },
    {
        id: 5,
        name: 'The Clockwork City of Cogsworth',
        author: 'SparkUser',
        authorId: 100,
        imageUrl: 'https://images.unsplash.com/photo-1496464643326-b252093fee6b?q=80&w=800&auto.format&fit=crop',
        bannerUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto.format&fit=crop',
        tagline: 'Where steam and steel shape destiny.',
        synopsis: 'A city powered by steam and intricate clockwork, where every citizen is part artisan, part engineer.',
        genreTags: ['Steampunk', 'Fantasy', 'Industrial'],
        lorebook: [
            { id: 7, category: 'Location', name: 'The Great Cog', description: 'The massive, city-sized gear at the heart of Cogsworth. Its constant, thunderous rotation powers every mechanism in the city. To interfere with it is the highest crime.' },
            { id: 8, category: 'Faction', name: 'The Guild of Artificers', description: 'The governing body of Cogsworth. Social status within the guild is determined by the complexity and elegance of one\'s personal automatons and inventions.' },
        ],
        rules: "1. Do not interfere with the Great Cog, the city's power source. 2. Guild rivalries must remain non-lethal. 3. All automatons must be registered.",
        members: [worldMember1, worldMember3],
        locations: [
            {
                category: "GEARWORKS DISTRICT",
                channels: [
                    { 
                        id: 401, 
                        name: "The Brass Bailey", 
                        description: "A bustling market for gears, gadgets, and gizmos.",
                        messages: []
                    },
                    { id: 402, name: "The Steamforge", description: "Where the city's greatest inventions are born.", messages: [] }
                ]
            }
        ]
    }
];

// --- Story Data ---
export const stories: Story[] = [
    {
        id: 3,
        type: 'Story',
        name: 'The Serpent\'s Heir',
        authorId: 100,
        imageUrl: 'https://images.unsplash.com/photo-1608661476389-9881387d75a8?q=80&w=800&auto.format&fit=crop',
        status: 'Published',
        synopsis: 'An ancient prophecy, a forgotten bloodline, and a power that could either save the world or shatter it. Kaelen discovers his past is not what it seems.',
        genreTags: ['Fantasy', 'Adventure', 'Mystery'],
        mainCharacterIds: [1],
        coAuthorIds: [103],
        chapters: [
            {
                id: 3001,
                title: 'A Shadow in the Market',
                content: "The job was simple: lift a key from a merchant in the crowded Synth-Alley Market. For a rogue of Kaelen's skill, it should have been child's play. But this key was different. It hummed with a faint, magical energy, and it wasn't just the merchant who wanted it. The moment his fingers closed around the cold metal, he felt a jolt, not of magic, but of memory. A vision of a serpent, coiled around a silver throne... The Onyx Hand would not be pleased.",
                status: 'Published'
            },
            {
                id: 3002,
                title: 'Whispers from the Past',
                content: "This chapter is still a work in progress...",
                status: 'Draft'
            }
        ],
        cast: [
            { characterId: 1, role: 'Protagonist' },
            { characterId: 4, role: 'Rival' }
        ],
        lorebook: [
            { id: 1, category: 'Location', name: 'Synth-Alley Market', description: 'A sprawling black market in the undercity, known for illegal tech and forbidden spell components.' },
            { id: 2, category: 'Item', name: 'The Serpent Key', description: 'An ancient artifact that hums with magical energy. Its true purpose is unknown.' },
            { id: 3, category: 'Concept', name: 'The Onyx Hand', description: 'A notorious guild of thieves and assassins Kaelen once belonged to.' }
        ]
    }
];

// --- Party Data ---
const partyMember1: PartyMember = { ...currentUser, isHost: true };
const partyMember2: PartyMember = { ...otherUser1, isHost: false };
const partyMember3: PartyMember = { ...otherUser2, isHost: false };

export const parties: Party[] = [
    {
        id: 104,
        name: "The Starlight Gala (Open RP)",
        description: "A night of elegance, intrigue, and cosmic wonder. All are welcome to attend the annual celestial ball.",
        imageUrl: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=800&auto.format&fit=crop",
        hostId: otherUser1.id,
        isPublic: true,
        members: [partyMember2, partyMember3, { ...currentUser, isHost: false }],
        chat: [
            { id: 1, text: "The ballroom is stunning! The star projections on the ceiling are breathtaking.", timestamp: "8:01 PM", sender: partyMember3 },
            { id: 2, text: "Welcome everyone! So glad you could make it. The celestial orchestra will begin shortly.", timestamp: "8:02 PM", sender: partyMember2 }
        ],
        stage: {
            mode: 'social',
            social: {
                sharedImages: [
                    'https://images.unsplash.com/photo-1531305942449-01051018c134?q=80&w=800&auto.format&fit=crop',
                    'https://images.unsplash.com/photo-1506485338023-6ce5f38de033?q=80&w=800&auto.format&fit=crop'
                ],
                musicUrl: 'https://example.com/ambient-music.mp3'
            }
        },
        rpFormat: 'Open',
        genreTags: ['Social', 'Modern', 'Supernatural'],
        rules: 'Formal attire is required. No combat in the main ballroom. Disguises are encouraged.',
        castingCall: ['Diplomats', 'Spies', 'Celebrities', 'Otherworldly Beings']
    },
    {
        id: 108,
        name: "Aethelgard Watch Party: 'Neon Ghosts'",
        description: "Let's watch the classic Aethelgard anime 'Neon Ghosts' together. Spoilers allowed!",
        imageUrl: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto.format&fit=crop",
        hostId: currentUser.id,
        isPublic: true,
        members: [partyMember1, partyMember3],
        chat: [
            { id: 1, text: "Getting the stream set up now. Get your popcorn!", timestamp: "9:00 PM", sender: partyMember1 },
            { id: 2, text: "Yesss! This is my favorite episode.", timestamp: "9:01 PM", sender: partyMember3 }
        ],
        stage: {
            mode: 'theatre',
            theatre: {
                videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', // Placeholder
                isPlaying: true,
                progress: 120, // 2 minutes in
            }
        }
    },
    {
        id: 109,
        name: "The Dragon's Maw - D&D",
        description: "A one-shot D&D adventure. Brave adventurers needed to investigate the Dragon's Maw cavern.",
        imageUrl: "https://images.unsplash.com/photo-1579636246122-822b8397a61f?q=80&w=800&auto.format&fit=crop",
        hostId: currentUser.id,
        isPublic: true,
        members: [partyMember1, partyMember2, partyMember3],
        chat: [
            { id: 1, text: "Alright everyone, the map is up. You see the entrance to the cave before you. What do you do?", timestamp: "7:30 PM", sender: partyMember1 },
            { id: 2, text: "I want to check for traps.", timestamp: "7:31 PM", sender: partyMember2 },
            { id: 3, text: "Okay, roll an investigation check.", timestamp: "7:31 PM", sender: partyMember1 },
            { 
                id: 4, 
                text: "rolls for Investigation.",
                timestamp: "7:32 PM", 
                sender: partyMember2,
                roll: { command: '1d20+3', rolls: [15], modifier: 3, total: 18 }
            },
            { id: 5, text: "18 is a success! You spot a cleverly hidden tripwire just inside the cave entrance.", timestamp: "7:33 PM", sender: partyMember1 }
        ],
        stage: {
            mode: 'tabletop',
            tabletop: {
                mapUrl: 'https://images.unsplash.com/photo-1620498234502-863a1aed065c?q=80&w=1200&auto.format&fit=crop',
                pinnedCharacterIds: [1, 4] // Kaelen and Lyra
            }
        },
        rpFormat: 'Group',
        genreTags: ['Fantasy', 'D&D', 'Adventure'],
        rules: 'Standard 5e rules. Level 3 characters. Please be respectful of other players.',
        castingCall: ['1x Healer', '1x Tank', '2x Damage Dealers']
    },
    {
        id: 110,
        name: "Live D&D Session with the GM",
        description: "Join me live as we run through the Whispering Caves. Q&A afterwards!",
        imageUrl: "https://images.unsplash.com/photo-1587180433438-1a8815a57e3c?q=80&w=800&auto.format&fit=crop",
        hostId: currentUser.id,
        isPublic: true,
        members: [partyMember1, partyMember2],
        chat: [
            { id: 1, text: "Hey everyone, getting set up for the live stream in a few minutes!", timestamp: "6:55 PM", sender: partyMember1 }
        ],
        stage: {
            mode: 'live',
        }
    }
];

// --- Home Feed Data ---
export const posts: Post[] = [
    {
        id: 1,
        author: currentUser,
        timestamp: '2 hours ago',
        content: "Just published a new world: The Clockwork City of Cogsworth! It's a steampunk-inspired city where everything runs on gears and steam. Looking for players to help me explore it! #worldbuilding #steampunk",
        sparks: 25,
        sparkedBy: [],
        comments: 0,
    },
    {
        id: 2,
        author: currentUser,
        character: initialUserCreations.find(c => c.name === 'Kaelen'),
        timestamp: '5 hours ago',
        content: "The shadows in this city... they have teeth. Found a strange artifact in the Undercity market. It hums with a power I don't recognize. This could be trouble.",
        sparks: 152,
        sparkedBy: [101],
        comments: 0,
    },
    {
        id: 3,
        author: otherUser1,
        timestamp: '1 day ago',
        content: "Looking for a 1x1 RP partner. I have a new sorceress character, Lyra, who's a bit of a cosmic wanderer. DM me if you're interested in a high-fantasy adventure!",
        sparks: 78,
        sparkedBy: [100],
        comments: 3,
    }
];

export const comments: Comment[] = [
    {
        id: 1,
        postId: 3,
        author: currentUser,
        timestamp: '1 day ago',
        content: "I'd be interested! My character Kaelen is a rogue who could use a change of scenery.",
        sparks: 5,
        sparkedBy: [],
    },
    {
        id: 2,
        postId: 3,
        author: otherUser1, // AriaNightwind
        character: allCharacters.find(c => c.name === 'Lyra'),
        timestamp: '1 day ago',
        content: "A rogue, you say? Lyra is always looking for someone to keep her out of trouble... or get her into it. A cosmic wanderer and a shadow walker could be an interesting pair.",
        sparks: 12,
        sparkedBy: [100],
    },
     {
        id: 3,
        postId: 3,
        author: currentUser,
        character: allCharacters.find(c => c.name === 'Kaelen'),
        timestamp: '23 hours ago',
        content: "He's more of the 'get into trouble' variety. Where is this wanderer starting her journey?",
        sparks: 8,
        sparkedBy: [101],
    }
];

export const memeTemplates: MemeTemplate[] = [
  {
    id: 'distracted-bf',
    name: 'Distracted Boyfriend',
    imageUrl: 'https://i.imgflip.com/1ur9b0.jpg',
  },
  {
    id: 'drake',
    name: 'Drake Hotline Bling',
    imageUrl: 'https://i.imgflip.com/30b1gx.jpg',
  },
  {
    id: 'two-buttons',
    name: 'Two Buttons',
    imageUrl: 'https://i.imgflip.com/1g8my4.jpg',
  },
  {
    id: 'change-my-mind',
    name: 'Change My Mind',
    imageUrl: 'https://i.imgflip.com/24y43o.jpg',
  },
  {
    id: 'is-this-a-pigeon',
    name: 'Is This A Pigeon',
    imageUrl: 'https://i.imgflip.com/2x1s2i.jpg',
  },
  {
    id: 'woman-yelling-cat',
    name: 'Woman Yelling at Cat',
    imageUrl: 'https://i.imgflip.com/3a1oec.jpg',
  },
  {
    id: 'bernie',
    name: 'Bernie Sanders Mittens',
    imageUrl: 'https://i.imgflip.com/4u0h2h.jpg'
  },
  {
    id: 'expanding-brain',
    name: 'Expanding Brain',
    imageUrl: 'https://i.imgflip.com/1jwhww.jpg'
  }
];