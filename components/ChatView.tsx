



import React, { useEffect, useRef, useState } from 'react';
// FIX: Imported Conversation type from ../types as it is not exported from mockData.
import { currentUser } from '../mockData';
import { Conversation, UserCreation } from '../types';
import UserAvatar from './UserAvatar';
import MessageBubble from './MessageBubble';
import CharacterSelectorModal from './CharacterSelectorModal';

const ArrowLeftIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z" clipRule="evenodd" /></svg>;
const PaperAirplaneIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" /></svg>;

interface ChatViewProps {
    conversation: Conversation;
    onBack: () => void;
    onSendMessage: (conversationId: number, text: string, character?: UserCreation) => void;
    userCreations: UserCreation[];
}

const ChatView: React.FC<ChatViewProps> = ({ conversation, onBack, onSendMessage, userCreations }) => {
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const [messageText, setMessageText] = useState('');
    const [isSelectorOpen, setIsSelectorOpen] = useState(false);
    const [selectedVoiceId, setSelectedVoiceId] = useState<number>(currentUser.id);

    const userCharacters = userCreations.filter(c => c.type === 'Character' || c.type === 'AI Character') as UserCreation[];
    
    const selectedVoice = selectedVoiceId === currentUser.id
        ? { ...currentUser, name: 'You', epithet: 'Yourself', imageUrl: currentUser.avatarUrl }
        : userCharacters.find(c => c.id === selectedVoiceId);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }

    useEffect(scrollToBottom, [conversation.messages]);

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
        onSendMessage(conversation.id, messageText, character);
        setMessageText('');
    };

    const noiseBg = "bg-[url('data:image/svg+xml,%3Csvg%20viewBox%3D%220%200%20200%20200%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cfilter%20id%3D%22noiseFilter%22%3E%3CfeTurbulence%20type%3D%22fractalNoise%22%20baseFrequency%3D%220.65%22%20numOctaves%3D%223%22%20stitchTiles%3D%22stitch%22%2F%3E%3C%2Ffilter%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20filter%3D%22url(%23noiseFilter)%22%2F%3E%3C%2Fsvg%3E')] opacity-[0.02]";

    return (
        <div className="flex flex-col h-full bg-gray-900/50">
            {/* Header */}
            <header className="flex items-center gap-3 p-3 border-b border-violet-500/30 flex-shrink-0 bg-gray-900/80 backdrop-blur-sm z-10">
                <button onClick={onBack} className="md:hidden p-2 text-gray-300 hover:text-white">
                    <ArrowLeftIcon />
                </button>
                <UserAvatar src={conversation.participant.avatarUrl} size="10" />
                <h2 className="font-bold text-white">{conversation.participant.name}</h2>
            </header>

            {/* Messages */}
            <div className={`relative flex-grow p-4 overflow-y-auto flex flex-col gap-4`}>
                <div className={`absolute inset-0 ${noiseBg}`}></div>
                {conversation.messages.map(message => (
                    <MessageBubble key={message.id} message={message} participant={conversation.participant} />
                ))}
                <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-violet-500/30 flex-shrink-0 bg-gray-900/80 backdrop-blur-sm z-10">
                <div className="flex items-end gap-2 bg-gray-800/80 border border-violet-500/30 rounded-2xl p-2 w-full">
                    <button onClick={() => setIsSelectorOpen(true)} className="flex-shrink-0 self-center rounded-full ring-2 ring-transparent hover:ring-cyan-400 transition-all">
                        <UserAvatar src={selectedVoice?.imageUrl} size="10" />
                    </button>
                    <textarea 
                        ref={textareaRef}
                        value={messageText}
                        onChange={(e) => setMessageText(e.target.value)}
                        onKeyDown={(e) => { if(e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }}}
                        placeholder="Type your message..." 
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
    );
};

export default ChatView;