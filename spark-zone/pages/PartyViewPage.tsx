

import React, { useRef, useEffect, useState } from 'react';
import { Party, PartyMessage, DiceRoll, PartyMember, UserCreation, User } from '../types';
import { currentUser, allCharacters } from '../mockData';
import UserAvatar from '../components/UserAvatar';
import CharacterSelectorModal from '../components/CharacterSelectorModal';

// --- ICONS ---
const ArrowLeftIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z" clipRule="evenodd" /></svg>;
const PaperAirplaneIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" /></svg>;
const UsersIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path d="M10 8a3 3 0 100-6 3 3 0 000 6zM3.465 14.493a1.23 1.23 0 00.41 1.412A9.957 9.957 0 0010 18c2.31 0 4.438-.784 6.131-2.095a1.23 1.23 0 00.41-1.412A9.995 9.995 0 0010 12c-2.31 0-4.438.784-6.131-2.095z" /></svg>;
const DiceIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path d="M14.5 3.5a.5.5 0 01.5.5v12a.5.5 0 01-.5.5h-9a.5.5 0 01-.5-.5v-12a.5.5 0 01.5-.5h9zM10 6a1 1 0 100-2 1 1 0 000 2zm-3 3a1 1 0 100-2 1 1 0 000 2zm6 0a1 1 0 100-2 1 1 0 000 2zm-3 3a1 1 0 100-2 1 1 0 000 2z" /></svg>;
const MessageIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M10 2c-4.418 0-8 3.134-8 7 0 2.444 1.206 4.634 3.09 5.982.257.185.334.502.213.766l-1.06 1.768a.75.75 0 001.28.766l1.23-2.05a.75.75 0 01.62-.358 10.42 10.42 0 002.83 0 .75.75 0 01.62.358l1.23 2.05a.75.75 0 001.28-.766l-1.06-1.768a.75.75 0 01.213-.766A7.96 7.96 0 0018 9c0-3.866-3.582-7-8-7z" clipRule="evenodd" /></svg>;

// --- Stage Components ---
const SocialStage: React.FC<{ party: Party }> = ({ party }) => (
    <div className="w-full h-full bg-gray-900/50 flex items-center justify-center p-4">
        <div className="grid grid-cols-2 gap-4 max-w-lg w-full">
            {(party.stage.social?.sharedImages || []).map((img, i) => (
                <div key={i} className="aspect-video rounded-lg overflow-hidden border border-violet-500/30">
                    <img src={img} className="w-full h-full object-cover" />
                </div>
            ))}
        </div>
    </div>
);

const TheatreStage: React.FC<{ party: Party }> = ({ party }) => (
    <div className="w-full h-full bg-black flex items-center justify-center">
        {/* In a real app, this would be a synchronized video player */}
        <div className="aspect-video w-full max-w-4xl bg-gray-900 border border-violet-500/30 rounded-lg flex flex-col items-center justify-center text-gray-400">
            <p>Video Player Placeholder</p>
            <p className="text-sm">{party.stage.theatre?.videoUrl}</p>
        </div>
    </div>
);

const TabletopStage: React.FC<{ party: Party }> = ({ party }) => (
    <div 
        className="w-full h-full bg-cover bg-center bg-gray-800"
        style={{ backgroundImage: `url(${party.stage.tabletop?.mapUrl})` }}
    >
        {!party.stage.tabletop?.mapUrl && (
            <div className="w-full h-full bg-gray-900/50 flex items-center justify-center text-gray-400">
                <p>The Game Master hasn't set a map yet.</p>
            </div>
        )}
    </div>
);

const LiveStage: React.FC<{ party: Party }> = ({ party }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isLive, setIsLive] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const isHost = party.hostId === currentUser.id;

    const startBroadcast = async () => {
        setError(null);
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
            setIsLive(true);
        } catch (err) {
            console.error("Error accessing media devices.", err);
            setError("Could not access camera and microphone. Please check your browser permissions.");
        }
    };
    
    // In a real app, this would be handled via a WebSocket or WebRTC connection state
    const isHostLive = isHost && isLive;

    if (isHost) {
        return (
            <div className="w-full h-full bg-black flex flex-col items-center justify-center text-center p-4">
                {isLive ? (
                    <>
                        <video ref={videoRef} autoPlay muted playsInline className="w-full h-full max-h-[80%] rounded-lg border border-violet-500/30" />
                        <p className="mt-4 text-green-400 font-semibold">You are live!</p>
                    </>
                ) : (
                    <>
                        <h3 className="text-2xl font-bold text-white">You are the Host</h3>
                        <p className="text-gray-400 my-4 max-w-md">When you're ready, start the broadcast to stream your camera and microphone to the party.</p>
                        <button onClick={startBroadcast} className="px-6 py-3 bg-cyan-500 text-white font-semibold rounded-full shadow-lg shadow-cyan-500/30 hover:bg-cyan-400 transform hover:-translate-y-1 transition-all">
                            Go Live
                        </button>
                        {error && <p className="text-red-400 mt-4 text-sm">{error}</p>}
                    </>
                )}
            </div>
        );
    }

    // Viewer's perspective
    return (
        <div className="w-full h-full bg-black flex flex-col items-center justify-center text-center p-4">
            <div className="w-full max-w-xl aspect-video bg-gray-900 rounded-lg border border-violet-500/30 flex items-center justify-center">
                <p className="text-gray-400">Waiting for the host to go live...</p>
            </div>
            <h3 className="text-xl font-bold text-white mt-4">Live Broadcast</h3>
            <p className="text-gray-500">The host's stream will appear here automatically when they start.</p>
        </div>
    );
};

// --- Chat Components ---
const DiceRollResult: React.FC<{ roll: DiceRoll }> = ({ roll }) => (
    <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-md p-2 mt-1">
        <div className="flex items-center gap-2 text-sm text-cyan-300 font-semibold">
            <DiceIcon />
            <span>{roll.command}</span>
            <span className="text-gray-400">→</span>
            <span>[{roll.rolls.join(', ')}] {roll.modifier >= 0 ? '+' : '-'} {Math.abs(roll.modifier)}</span>
        </div>
        <div className="text-center font-bold text-lg text-white mt-1">
            Total: {roll.total}
        </div>
    </div>
);

const ChatMessage: React.FC<{ message: PartyMessage }> = ({ message }) => (
    <div className="flex items-start gap-3">
        <UserAvatar src={message.character?.imageUrl || message.sender.avatarUrl} size="10" />
        <div className="flex-grow min-w-0">
            <div className="flex items-baseline gap-2">
                <p className="font-bold text-white truncate">{message.character?.name || message.sender.name}</p>
                <p className="text-xs text-gray-500 flex-shrink-0">{message.timestamp}</p>
            </div>
            <p className="text-gray-300 whitespace-pre-wrap">{message.text}</p>
            {message.roll && <DiceRollResult roll={message.roll} />}
        </div>
    </div>
);

const PinnedCharacters: React.FC<{ party: Party }> = ({ party }) => {
    const pinnedChars = (party.stage.tabletop?.pinnedCharacterIds || [])
        .map(id => allCharacters.find(c => c.id === id))
        .filter(Boolean);

    if (pinnedChars.length === 0) return null;

    return (
        <div className="p-3 border-b border-violet-500/30">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Pinned Characters</h3>
            <div className="space-y-2">
                {pinnedChars.map(char => (
                    <div key={char!.id} className="flex items-center gap-2">
                        <UserAvatar src={char!.imageUrl} size="8" />
                        <span className="text-sm font-semibold text-white">{char!.name}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};


interface PartyViewPageProps {
    party: Party;
    onExit: () => void;
    onSendMessage: (partyId: number, text: string, character?: UserCreation) => void;
    userCreations: UserCreation[];
    onStartConversation: (userId: number) => void;
    currentUser: User;
}

const PartyViewPage: React.FC<PartyViewPageProps> = ({ party, onExit, onSendMessage, userCreations, onStartConversation, currentUser }) => {
    const [message, setMessage] = useState('');
    const [isSelectorOpen, setIsSelectorOpen] = useState(false);
    const [selectedVoiceId, setSelectedVoiceId] = useState<number>(currentUser.id);
    const [showMembers, setShowMembers] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [party.chat]);
    
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            const scrollHeight = textareaRef.current.scrollHeight;
            textareaRef.current.style.height = `${scrollHeight}px`;
        }
    }, [message]);
    
    const userCharacters = userCreations.filter(c => c.type === 'Character' || c.type === 'AI Character') as UserCreation[];
    
    const selectedVoice = selectedVoiceId === currentUser.id
        ? { ...currentUser, name: 'You', epithet: 'Yourself', imageUrl: currentUser.avatarUrl }
        : userCharacters.find(c => c.id === selectedVoiceId);

    const handleSendMessage = () => {
        if (!message.trim()) return;
        const character = selectedVoiceId === currentUser.id ? undefined : userCharacters.find(c => c.id === selectedVoiceId);
        onSendMessage(party.id, message, character);
        setMessage('');
    };
    
    const renderStage = () => {
        switch (party.stage.mode) {
            case 'social': return <SocialStage party={party} />;
            case 'theatre': return <TheatreStage party={party} />;
            case 'tabletop': return <TabletopStage party={party} />;
            case 'live': return <LiveStage party={party} />;
            default: return <div className="w-full h-full bg-gray-900 flex items-center justify-center"><p>Loading Stage...</p></div>;
        }
    };

    return (
        <div className="flex h-screen w-full bg-black text-gray-100 font-sans">
            <main className="flex-1 flex flex-col min-w-0 h-full">
                {renderStage()}
            </main>

            <aside className="w-full md:w-96 flex-shrink-0 bg-gray-900/80 backdrop-blur-sm border-l border-violet-500/30 flex flex-col h-full">
                <header className="p-3 border-b border-violet-500/30 flex justify-between items-center flex-shrink-0">
                    <div className="flex items-center gap-2 min-w-0">
                        <button onClick={onExit} className="p-1 rounded-md text-gray-400 hover:text-white" title="Exit Party"><ArrowLeftIcon /></button>
                        <div className="min-w-0">
                            <h2 className="text-lg font-bold text-white truncate">{party.name}</h2>
                            <button onClick={() => setShowMembers(s => !s)} className="flex items-center gap-1 text-xs text-gray-400 hover:text-cyan-400">
                                <UsersIcon className="w-3 h-3" /> 
                                {party.members.length} members
                            </button>
                        </div>
                    </div>
                </header>
                
                {showMembers && (
                    <div className="p-3 border-b border-violet-500/30 flex-shrink-0">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Party Members</h3>
                        <div className="space-y-2">
                            {party.members.map(member => (
                                <div key={member.id} className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <UserAvatar src={member.avatarUrl} size="8" />
                                        <span className={`text-sm font-semibold ${member.isHost ? 'text-cyan-400' : 'text-white'}`}>{member.name}</span>
                                    </div>
                                    {member.id !== currentUser.id && (
                                        <button onClick={() => onStartConversation(member.id)} className="p-1 rounded-full text-gray-400 hover:bg-violet-500/20 hover:text-cyan-400" aria-label={`Message ${member.name}`}>
                                            <MessageIcon />
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                
                {party.stage.mode === 'tabletop' && <PinnedCharacters party={party} />}
                
                <div className="flex-grow p-4 overflow-y-auto flex flex-col gap-6">
                    {party.chat.map(msg => <ChatMessage key={msg.id} message={msg} />)}
                    <div ref={messagesEndRef} />
                </div>

                <div className="p-3 border-t border-violet-500/30 flex-shrink-0 bg-gray-900/50">
                    <div className="flex items-end gap-2 bg-gray-800/60 border border-violet-500/40 rounded-lg p-2">
                        <button onClick={() => setIsSelectorOpen(true)} className="flex-shrink-0 self-center rounded-full ring-2 ring-transparent hover:ring-cyan-400 transition-all">
                            <UserAvatar src={selectedVoice?.imageUrl} size="10" />
                        </button>
                        <textarea ref={textareaRef} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Type a message or /roll..." className="w-full bg-transparent text-gray-200 focus:outline-none resize-none max-h-40" rows={1}/>
                        <button onClick={handleSendMessage} className="p-2 text-cyan-400 hover:text-cyan-300"><PaperAirplaneIcon /></button>
                    </div>
                </div>
            </aside>
            {isSelectorOpen && (
                <CharacterSelectorModal
                    isOpen={isSelectorOpen}
                    onClose={() => setIsSelectorOpen(false)}
                    characters={userCharacters}
                    currentUser={currentUser}
                    selectedId={selectedVoiceId}
                    onSelect={(id) => {
                        setSelectedVoiceId(id);
                        setIsSelectorOpen(false);
                    }}
                />
            )}
        </div>
    );
};

export default PartyViewPage;
