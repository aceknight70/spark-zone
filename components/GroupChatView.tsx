

import React, { useEffect, useRef, useState } from 'react';
import { currentUser } from '../mockData';
import { WorldLocation, World, UserCreation } from '../types';
import GroupMessageBubble from './GroupMessageBubble';
import UserAvatar from './UserAvatar';
import CharacterSelectorModal from './CharacterSelectorModal';

const PaperAirplaneIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" /></svg>;
const ArrowLeftIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z" clipRule="evenodd" /></svg>;

interface GroupChatViewProps {
    location: WorldLocation;
    world: World;
    onBack?: () => void;
    onSendMessage: (worldId: number, locationId: number, text: string, character?: UserCreation) => void;
    userCreations: UserCreation[];
}

const GroupChatView: React.FC<GroupChatViewProps> = ({ location, world, onBack, onSendMessage, userCreations }) => {
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const [messageText, setMessageText] = useState('');
    const [isSelectorOpen, setIsSelectorOpen] = useState(false);
    const [selectedVoiceId, setSelectedVoiceId] = useState<number>(currentUser.id);

    const userCharacters = userCreations.filter(c => c.type === 'Character' || c.type === 'AI Character') as UserCreation[];
    
    // FIX: Unify the data structure for the voice's image source by adding an `imageUrl` property.
    const selectedVoice = selectedVoiceId === currentUser.id
        ? { ...currentUser, name: 'You', epithet: 'Yourself', imageUrl: currentUser.avatarUrl }
        : userCharacters.find(c => c.id === selectedVoiceId);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "auto" });
    }

    useEffect(scrollToBottom, [location.messages]);

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            const scrollHeight = textareaRef.current.scrollHeight;
            textareaRef.current.style.height = `${scrollHeight}px`;
        }
    }, [messageText]);

    const handleSend = () => {
        if (!messageText.trim()) return;
        const character = selectedVoiceId === currentUser.id ? undefined : userCharacters.find(c => c.id === selectedVoiceId);
        onSendMessage(world.id, location.id, messageText, character);
        setMessageText('');
    };

    return (
        <main className="relative flex-grow flex flex-col h-full bg-black/20">
             {/* Background Image */}
            {location.imageUrl && (
                <>
                    <div 
                        className="absolute inset-0 bg-cover bg-center transition-all duration-500" 
                        style={{ backgroundImage: `url(${location.imageUrl})` }}
                    ></div>
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
                </>
            )}

             {/* UI Layer */}
            <div className="relative flex flex-col h-full">
                {/* Header */}
                <header className="p-3 border-b border-violet-500/30 flex-shrink-0 flex items-center gap-2 bg-black/30">
                    {onBack && (
                        <button onClick={onBack} className="md:hidden p-2 -ml-2 rounded-md text-gray-300 hover:text-white transition-colors" aria-label="Back">
                            <ArrowLeftIcon />
                        </button>
                    )}
                    <div>
                        <h2 className="font-bold text-white truncate"># {location.name}</h2>
                        <p className="text-xs text-gray-400 truncate hidden sm:block">{location.description}</p>
                    </div>
                </header>

                {/* Messages */}
                <div className="flex-grow p-4 overflow-y-auto flex flex-col gap-6">
                    {location.messages.map(message => (
                        <GroupMessageBubble key={message.id} message={message} />
                    ))}
                    <div ref={messagesEndRef} />
                </div>
                
                {/* Input */}
                <div className="p-4 border-t border-violet-500/30 flex-shrink-0 bg-gray-900/50">
                    <div className="flex items-end gap-2 bg-gray-800/60 border border-violet-500/40 rounded-lg p-2">
                        <button onClick={() => setIsSelectorOpen(true)} className="flex-shrink-0 self-center rounded-full ring-2 ring-transparent hover:ring-cyan-400 transition-all">
                            {/* FIX: Use the unified `imageUrl` property. */}
                             <UserAvatar src={selectedVoice?.imageUrl} size="10" />
                        </button>
                        <textarea 
                            ref={textareaRef}
                            value={messageText}
                            onChange={(e) => setMessageText(e.target.value)}
                            placeholder={`Message in #${location.name}`}
                            className="w-full bg-transparent text-gray-200 focus:outline-none resize-none max-h-40 overflow-y-auto"
                            rows={1}
                        />
                        <button onClick={handleSend} className="p-2 text-cyan-400 hover:text-cyan-300 transition-colors self-end disabled:opacity-50" disabled={!messageText.trim()}>
                            <PaperAirplaneIcon />
                        </button>
                    </div>
                </div>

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
        </main>
    );
};

export default GroupChatView;