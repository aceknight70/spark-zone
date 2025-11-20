


import React, { useState } from 'react';
import { Page, World, Character, Story, Party, Conversation, Message, GroupMessage, Post, UserCreation, User, PartyMessage, Chapter, LoreEntry, DiceRoll, Comment } from '../types';
import { 
    worlds as initialWorlds, 
    characters as initialCharacters, 
    stories as initialStories, 
    parties as initialParties,
    conversations as initialConversations,
    posts as initialPosts,
    comments as initialComments,
    currentUser,
    allUsers,
    initialUserCreations
} from '../mockData';
import NavBar from '../components/NavBar';
import HomePage from './HomePage';
import ExplorePage from './ExplorePage';
import WorkshopPage from './WorkshopPage';
import MessengerPage from './MessengerPage';
import ProfilePage from './ProfilePage';
import WorldPage from './WorldPage';
import WorldWorkshop from './WorldWorkshop';
import CharacterCreationPage from './CharacterCreationPage';
import CharacterPage from './CharacterPage';
import StoryCreationPage from './StoryCreationPage';
import StoryWorkshopPage from './StoryWorkshopPage';
import StoryReaderPage from './StoryReaderPage';
import WorldCreationPage from './WorldCreationPage';
import PartyPage from './PartyPage';
import PartyViewPage from './PartyViewPage';
import PartyWorkshopPage from './PartyWorkshopPage';
import ProfileEditorPage from './ProfileEditorPage';
import CommentModal from '../components/CommentModal';
import MemeCreationPage from './MemeCreationPage';

// --- UTILITIES ---
function parseDiceCommand(command: string): { count: number; sides: number; modifier: number } | null {
    const match = command.match(/^((\d*)d(\d+))?\s*([+-]\s*\d+)?$/i);
    if (!match) return null;

    const dicePart = match[1];
    const count = match[2] ? parseInt(match[2], 10) : (dicePart ? 1 : 0);
    const sides = match[3] ? parseInt(match[3], 10) : 0;
    const modifier = match[4] ? parseInt(match[4].replace(/\s/g, ''), 10) : 0;

    if (count === 0 && modifier === 0) return null;
    return { count, sides, modifier };
}

function executeRoll(parsed: { count: number; sides: number; modifier: number }): { rolls: number[], total: number } {
    const rolls: number[] = [];
    let sum = 0;
    for (let i = 0; i < parsed.count; i++) {
        const roll = Math.floor(Math.random() * parsed.sides) + 1;
        rolls.push(roll);
        sum += roll;
    }
    return { rolls, total: sum + parsed.modifier };
}


const MainApp: React.FC = () => {
    // --- State Management ---
    const [activePage, setActivePage] = useState<Page>(Page.Home);

    // Data State
    const [allCharacters, setAllCharacters] = useState<Character[]>(initialCharacters);
    const [allStories, setAllStories] = useState<Story[]>(initialStories);
    const [allWorlds, setAllWorlds] = useState<World[]>(initialWorlds);
    const [allParties, setAllParties] = useState<Party[]>(initialParties);
    const [allConversations, setAllConversations] = useState<Conversation[]>(initialConversations);
    const [allPosts, setAllPosts] = useState<Post[]>(initialPosts);
    const [allComments, setAllComments] = useState<Comment[]>(initialComments);
    const [userProfile, setUserProfile] = useState<User>(currentUser);
    const [allMemes, setAllMemes] = useState<UserCreation[]>(initialUserCreations.filter(c => c.type === 'Meme'));


    // View/Edit State
    const [viewingWorldId, setViewingWorldId] = useState<number | null>(null);
    const [editingWorldId, setEditingWorldId] = useState<number | null>(null);
    const [isCreatingCharacter, setIsCreatingCharacter] = useState<boolean>(false);
    const [editingCharacterId, setEditingCharacterId] = useState<number | null>(null);
    const [viewingCharacterId, setViewingCharacterId] = useState<number | null>(null);
    const [isCreatingStory, setIsCreatingStory] = useState<boolean>(false);
    const [editingStoryId, setEditingStoryId] = useState<number | null>(null);
    const [viewingStoryId, setViewingStoryId] = useState<number | null>(null);
    const [isCreatingWorld, setIsCreatingWorld] = useState<boolean>(false);
    const [editingPartyId, setEditingPartyId] = useState<number | null>(null);
    const [viewingPartyId, setViewingPartyId] = useState<number | null>(null);
    const [isCreatingParty, setIsCreatingParty] = useState<boolean>(false);
    const [isEditingProfile, setIsEditingProfile] = useState<boolean>(false);
    const [messengerInitialConvoId, setMessengerInitialConvoId] = useState<number | null>(null);
    const [viewingCommentsForPostId, setViewingCommentsForPostId] = useState<number | null>(null);
    const [isCreatingMeme, setIsCreatingMeme] = useState<boolean>(false);


    // --- Derived State ---
    const viewingWorld = allWorlds.find(w => w.id === viewingWorldId);
    const editingWorld = allWorlds.find(w => w.id === editingWorldId);
    const editingCharacter = allCharacters.find(c => c.id === editingCharacterId);
    const viewingCharacter = allCharacters.find(c => c.id === viewingCharacterId);
    const editingStory = allStories.find(s => s.id === editingStoryId);
    const viewingStory = allStories.find(s => s.id === viewingStoryId);
    const editingParty = allParties.find(p => p.id === editingPartyId);
    const viewingParty = allParties.find(p => p.id === viewingPartyId);
    const viewingPostForComments = allPosts.find(p => p.id === viewingCommentsForPostId);

    const userCreations: UserCreation[] = [
        ...allCharacters.filter(c => c.authorId === currentUser.id),
        ...allStories.filter(s => s.authorId === currentUser.id),
        ...allWorlds.filter(w => w.authorId === currentUser.id),
        ...allParties.filter(p => p.hostId === currentUser.id).map(p => ({
            id: p.id,
            type: 'RP Card' as 'RP Card',
            name: p.name,
            imageUrl: p.imageUrl,
            status: 'Active' as 'Active',
            authorId: p.hostId,
        })),
        ...allMemes.filter(m => m.authorId === currentUser.id)
    ];

    // --- MESSAGING HANDLERS ---
    const handleStartConversation = (targetUserId: number) => {
        if (targetUserId === currentUser.id) return;

        let conversation = allConversations.find(c => c.participant.id === targetUserId);
        
        if (!conversation) {
            const targetUser = allUsers.find(u => u.id === targetUserId);
            if (!targetUser) return; 

            const newConversation: Conversation = {
                id: Date.now(),
                participant: targetUser,
                messages: [],
            };
            setAllConversations(prev => [newConversation, ...prev]);
            conversation = newConversation;
        }
        
        setMessengerInitialConvoId(conversation.id);
        setActivePage(Page.Messenger);
    };

    const handleSendMessage = (conversationId: number, text: string, character?: UserCreation) => {
        const newMessage: Message = {
            id: Date.now(), text, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            senderId: currentUser.id, character,
        };
        setAllConversations(prev => prev.map(convo => 
            convo.id === conversationId ? { ...convo, messages: [...convo.messages, newMessage] } : convo
        ));
    };

    const handleCreateConversation = (participantId: number): number => {
        const existingConvo = allConversations.find(c => c.participant.id === participantId);
        if (existingConvo) {
            setMessengerInitialConvoId(existingConvo.id);
            setActivePage(Page.Messenger);
            return existingConvo.id;
        }

        const participant = allUsers.find(u => u.id === participantId);
        if (!participant) return 0;

        const newConversation: Conversation = { id: Date.now(), participant, messages: [] };
        setAllConversations(prev => [newConversation, ...prev]);
        setMessengerInitialConvoId(newConversation.id);
        setActivePage(Page.Messenger);
        return newConversation.id;
    };


    // --- WORKSHOP HANDLERS ---
    const handleSaveCharacter = (charData: Omit<Character, 'id' | 'status'> | Character) => {
        if ('id' in charData) { // Editing
            setAllCharacters(prev => prev.map(c => c.id === charData.id ? charData : c));
        } else { // Creating
            const newChar: Character = { ...charData, id: Date.now(), status: 'Published', authorId: currentUser.id };
            setAllCharacters(prev => [...prev, newChar]);
        }
        setIsCreatingCharacter(false);
        setEditingCharacterId(null);
    };
    
    const handleSaveWorld = (worldData: World) => {
        setAllWorlds(prev => {
            const exists = prev.some(w => w.id === worldData.id);
            return exists ? prev.map(w => w.id === worldData.id ? worldData : w) : [...prev, worldData];
        });
        setIsCreatingWorld(false);
        setEditingWorldId(null);
    };

    const handleCreateNewWorld = (newWorldData: Omit<World, 'id' | 'author' | 'bannerUrl' | 'lorebook' | 'rules' | 'members' | 'locations'>) => {
        const newWorld: World = {
            ...newWorldData,
            id: Date.now(),
            author: currentUser.name,
            authorId: currentUser.id,
            bannerUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto.format&fit=crop',
            lorebook: [],
            rules: "1. Be respectful.",
            members: [{...currentUser, role: 'Creator'}],
            locations: []
        };
        setAllWorlds(prev => [...prev, newWorld]);
        setIsCreatingWorld(false);
        setEditingWorldId(newWorld.id); // Go straight to editing
    };

    const handleSaveStory = (storyData: Story) => {
        setAllStories(prev => {
            const exists = prev.some(s => s.id === storyData.id);
            return exists ? prev.map(s => s.id === storyData.id ? storyData : s) : [...prev, storyData];
        });
        setIsCreatingStory(false);
        setEditingStoryId(null);
    };

    const handleCreateNewStory = (newStoryData: Omit<Story, 'id' | 'status' | 'chapters' | 'authorId' | 'cast' | 'lorebook'>) => {
        const newStory: Story = {
            ...newStoryData,
            id: Date.now(),
            status: 'Draft',
            authorId: currentUser.id,
            chapters: [],
            cast: [],
            lorebook: []
        };
        setAllStories(prev => [...prev, newStory]);
        setIsCreatingStory(false);
        setEditingStoryId(newStory.id);
    };

    const handleSaveParty = (partyData: Party) => {
        setAllParties(prev => {
            const exists = prev.some(p => p.id === partyData.id);
            return exists ? prev.map(p => p.id === partyData.id ? partyData : p) : [...prev, partyData];
        });
        setIsCreatingParty(false);
        setEditingPartyId(null);
    };
    
    const handleSaveMeme = (memeData: { name: string; imageUrl: string; }) => {
        const newMeme: UserCreation = {
            id: Date.now(),
            type: 'Meme',
            name: memeData.name,
            imageUrl: memeData.imageUrl,
            status: 'Published',
            authorId: currentUser.id,
        };
        setAllMemes(prev => [...prev, newMeme]);
        setIsCreatingMeme(false);
    };

    // --- POST & FEED HANDLERS ---
    const handleCreatePost = (content: string, character?: UserCreation) => {
        const newPost: Post = {
            id: Date.now(), author: currentUser, character, timestamp: 'Just now',
            content, sparks: 0, sparkedBy: [], comments: 0,
        };
        setAllPosts(prev => [newPost, ...prev]);
    };
    const handleSparkPost = (postId: number) => {
        setAllPosts(prev => prev.map(post => {
            if (post.id === postId) {
                const isSparked = post.sparkedBy.includes(currentUser.id);
                return {
                    ...post,
                    sparks: isSparked ? post.sparks - 1 : post.sparks + 1,
                    sparkedBy: isSparked ? post.sparkedBy.filter(id => id !== currentUser.id) : [...post.sparkedBy, currentUser.id]
                };
            }
            return post;
        }));
    };
    const handleOpenComments = (postId: number) => {
        setViewingCommentsForPostId(postId);
    };
    const handleCloseComments = () => {
        setViewingCommentsForPostId(null);
    };
    const handleCreateComment = (postId: number, content: string, character?: UserCreation) => {
        const newComment: Comment = {
            id: Date.now(),
            postId,
            author: currentUser,
            character,
            timestamp: 'Just now',
            content,
            sparks: 0,
            sparkedBy: [],
        };
        setAllComments(prev => [ ...prev, newComment]);
        setAllPosts(prev => prev.map(p => p.id === postId ? { ...p, comments: p.comments + 1 } : p));
    };
    const handleSparkCommentInList = (commentId: number) => {
        setAllComments(prev => prev.map(comment => {
            if (comment.id === commentId) {
                const isSparked = comment.sparkedBy.includes(currentUser.id);
                return {
                    ...comment,
                    sparks: isSparked ? comment.sparks - 1 : comment.sparks + 1,
                    sparkedBy: isSparked ? comment.sparkedBy.filter(id => id !== currentUser.id) : [...comment.sparkedBy, currentUser.id]
                };
            }
            return comment;
        }));
    };

    // --- PROFILE HANDLERS ---
     const handleUpdateProfile = (updatedData: Partial<User>) => {
        setUserProfile(prev => ({ ...prev, ...updatedData }));
    };

    // --- IN-WORLD/PARTY MESSAGING ---
    const handleSendGroupMessage = (worldId: number, locationId: number, text: string, character?: UserCreation) => {
        const sender = allWorlds.find(w => w.id === worldId)?.members.find(m => m.id === currentUser.id);
        if (!sender) return;
        const newMessage = { id: Date.now(), text, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit'}), sender, character };
        setAllWorlds(prev => prev.map(w => {
            if (w.id === worldId) {
                return { ...w, locations: w.locations.map(cat => ({ ...cat, channels: cat.channels.map(chan => 
                    chan.id === locationId ? { ...chan, messages: [...chan.messages, newMessage] } : chan
                )}))};
            }
            return w;
        }));
    };

    // FIX: The `DiceRoll` object was missing the `modifier` property. This has been corrected by capturing the modifier from the parsed command and including it in the new message's `roll` object.
    const handleSendPartyMessage = (partyId: number, text: string, character?: UserCreation) => {
        const sender = allParties.find(p => p.id === partyId)?.members.find(m => m.id === currentUser.id);
        if (!sender) return;

        let roll: DiceRoll | undefined = undefined;
        if (text.toLowerCase().startsWith('/roll')) {
            const command = text.substring(5).trim();
            const parsed = parseDiceCommand(command);
            if (parsed) {
                const result = executeRoll(parsed);
                roll = {
                    command,
                    ...result,
                    modifier: parsed.modifier,
                };
                text = `${sender.name} rolls for ${command}.`;
            } else {
                text = `${sender.name} tried to roll, but the command was invalid.`;
            }
        }
        
        const newMessage: PartyMessage = {
            id: Date.now(), text, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit'}),
            sender, character,
            roll: roll
        };
        setAllParties(prev => prev.map(p => 
            p.id === partyId ? { ...p, chat: [...p.chat, newMessage] } : p
        ));
    };

    // --- RENDER LOGIC ---
    const renderPage = () => {
        // EDITING & CREATION VIEWS (take priority)
        if (isEditingProfile) return <ProfileEditorPage currentUser={userProfile} onSave={(data) => { handleUpdateProfile(data); setIsEditingProfile(false); }} onExit={() => setIsEditingProfile(false)} />;
        if (isCreatingMeme) return <MemeCreationPage onExit={() => setIsCreatingMeme(false)} onSave={handleSaveMeme} />;
        if (editingWorld) return <WorldWorkshop world={editingWorld} onExit={() => setEditingWorldId(null)} onSave={handleSaveWorld} />;
        if (isCreatingWorld) return <WorldCreationPage onExit={() => setIsCreatingWorld(false)} onCreate={handleCreateNewWorld} />;
        if (isCreatingCharacter) return <CharacterCreationPage onExit={() => setIsCreatingCharacter(false)} onSave={handleSaveCharacter} />;
        if (editingCharacter) return <CharacterCreationPage characterToEdit={editingCharacter} onExit={() => setEditingCharacterId(null)} onSave={handleSaveCharacter} />;
        if (isCreatingStory) return <StoryCreationPage onExit={() => setIsCreatingStory(false)} onCreate={handleCreateNewStory} />;
        if (editingStory) return <StoryWorkshopPage story={editingStory} onExit={() => setEditingStoryId(null)} onSave={handleSaveStory} />;
        if (isCreatingParty) return <PartyWorkshopPage onExit={() => setIsCreatingParty(false)} onSave={handleSaveParty} />;
        if (editingParty) return <PartyWorkshopPage party={editingParty} onExit={() => setEditingPartyId(null)} onSave={handleSaveParty} />;
        
        // FULL-SCREEN VIEWING MODES
        if (viewingWorld) return <WorldPage world={viewingWorld} onExit={() => setViewingWorldId(null)} onSendGroupMessage={handleSendGroupMessage} userCreations={userCreations} onStartConversation={handleStartConversation} currentUser={userProfile} />;
        if (viewingCharacter) return <CharacterPage character={viewingCharacter} onExit={() => setViewingCharacterId(null)} onViewCharacter={(id) => setViewingCharacterId(id)} onEdit={() => setEditingCharacterId(viewingCharacter.id)} onStartConversation={handleStartConversation} currentUser={userProfile} />;
        if (viewingStory) return <StoryReaderPage story={viewingStory} onExit={() => setViewingStoryId(null)} onViewCharacter={(id) => setViewingCharacterId(id)} onStartConversation={handleStartConversation} currentUser={userProfile} />;
        if (viewingParty) return <PartyViewPage party={viewingParty} onExit={() => setViewingPartyId(null)} onSendMessage={handleSendPartyMessage} userCreations={userCreations} onStartConversation={handleStartConversation} currentUser={userProfile} />;

        // MAIN PAGES
        switch (activePage) {
            case Page.Home: return <HomePage posts={allPosts} onCreatePost={handleCreatePost} onSparkPost={handleSparkPost} onCommentPost={handleOpenComments} userCreations={userCreations} currentUser={userProfile} onStartConversation={handleStartConversation} />;
            case Page.Explore: return <ExplorePage onSelectWorld={(id) => setViewingWorldId(id)} onViewStory={(id) => setViewingStoryId(id)} onSelectParty={(id) => setViewingPartyId(id)} onStartConversation={handleStartConversation} currentUser={userProfile} />;
            case Page.Workshop: return <WorkshopPage userCreations={userCreations} onEditWorld={(id) => setEditingWorldId(id)} onCreateCharacter={() => setIsCreatingCharacter(true)} onEditCharacter={(id) => setEditingCharacterId(id)} onViewCharacter={(id) => setViewingCharacterId(id)} onCreateStory={() => setIsCreatingStory(true)} onEditStory={(id) => setEditingStoryId(id)} onViewStory={(id) => setViewingStoryId(id)} onCreateWorld={() => setIsCreatingWorld(true)} onCreateParty={() => setIsCreatingParty(true)} onEditParty={(id) => setEditingPartyId(id)} onCreateMeme={() => setIsCreatingMeme(true)} />;
            case Page.Party: return <PartyPage parties={allParties} onSelectParty={(id) => setViewingPartyId(id)} onCreateParty={() => setIsCreatingParty(true)} onEditParty={(id) => setEditingPartyId(id)} />;
            case Page.Messenger: return <MessengerPage conversations={allConversations} onSendMessage={handleSendMessage} onCreateConversation={handleCreateConversation} userCreations={userCreations} allUsers={allUsers} initialConversationId={messengerInitialConvoId} onClearInitialConversation={() => setMessengerInitialConvoId(null)} />;
            case Page.Profile: return <ProfilePage currentUser={userProfile} userCreations={userCreations} onUpdateProfile={handleUpdateProfile} onEditProfile={() => setIsEditingProfile(true)} />;
            default: return <HomePage posts={allPosts} onCreatePost={handleCreatePost} onSparkPost={handleSparkPost} onCommentPost={handleOpenComments} userCreations={userCreations} currentUser={userProfile} onStartConversation={handleStartConversation} />;
        }
    };

    return (
        <div className="h-screen w-full font-sans text-gray-100 flex flex-col md:flex-row">
            <main className="flex-1 overflow-y-auto pb-20 md:pb-0 md:pt-16">
                {renderPage()}
            </main>
             {viewingPostForComments && (
                <CommentModal
                    post={viewingPostForComments}
                    comments={allComments.filter(c => c.postId === viewingPostForComments.id).sort((a,b) => a.id - b.id)}
                    currentUser={userProfile}
                    userCreations={userCreations}
                    allUsers={allUsers}
                    onClose={handleCloseComments}
                    onCreateComment={handleCreateComment}
                    onSparkComment={handleSparkCommentInList}
                />
            )}
            <NavBar activePage={activePage} setActivePage={(page) => {
                 setViewingWorldId(null); setEditingWorldId(null); setIsCreatingCharacter(false); setEditingCharacterId(null);
                 setViewingCharacterId(null); setIsCreatingStory(false); setEditingStoryId(null); setViewingStoryId(null);
                 setIsCreatingWorld(false); setEditingPartyId(null); setViewingPartyId(null); setIsCreatingParty(false);
                 setIsEditingProfile(false); setViewingCommentsForPostId(null); setIsCreatingMeme(false);
                 setActivePage(page);
            }} />
        </div>
    );
};

export default MainApp;