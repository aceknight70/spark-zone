import React, { useState } from 'react';
import { User, UserCreation } from '../types';
import { currentUser } from '../mockData';
import UserAvatar from './UserAvatar';
import CharacterSelectorModal from './CharacterSelectorModal';

interface PostCreationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onCreatePost: (content: string, character?: UserCreation) => void;
    userCreations: UserCreation[];
}

const PostCreationModal: React.FC<PostCreationModalProps> = ({ isOpen, onClose, onCreatePost, userCreations }) => {
    const [content, setContent] = useState('');
    const [isSelectorOpen, setIsSelectorOpen] = useState(false);
    const [selectedVoiceId, setSelectedVoiceId] = useState<number>(currentUser.id);
    
    const userCharacters = userCreations.filter(c => c.type === 'Character' || c.type === 'AI Character') as UserCreation[];
    
    const selectedVoice = selectedVoiceId === currentUser.id
        ? { ...currentUser, name: 'You', epithet: 'Yourself', imageUrl: currentUser.avatarUrl }
        : userCharacters.find(c => c.id === selectedVoiceId);
        
    const handleSubmit = () => {
        if (!content.trim()) return;
        const character = selectedVoiceId === currentUser.id ? undefined : userCharacters.find(c => c.id === selectedVoiceId);
        onCreatePost(content, character);
        setContent('');
        onClose();
    };

    if (!isOpen) return null;

    return (
        <>
            <div className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm" onClick={onClose} aria-hidden="true"></div>
            <div className="fixed inset-x-4 bottom-24 z-50 bg-gray-900 border border-violet-500/50 rounded-lg shadow-xl p-4 animate-fadeInUp" role="dialog" aria-modal="true" aria-labelledby="modal-title">
                <h2 id="modal-title" className="text-lg font-bold text-cyan-400 mb-4">Create Post</h2>
                <textarea
                    className="w-full bg-gray-800/60 border border-violet-500/30 rounded-md p-2 text-gray-300 placeholder-gray-500 focus:outline-none resize-none"
                    rows={4}
                    placeholder="Let a spark of creativity fly..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    aria-label="Post content"
                ></textarea>
                <div className="text-sm mt-3 flex justify-between items-center">
                    <button onClick={() => setIsSelectorOpen(true)} className="flex items-center gap-2 bg-gray-800/60 border border-violet-500/50 rounded-full px-3 py-1 text-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500">
                         <UserAvatar src={selectedVoice?.imageUrl} size="6" />
                         <span className="text-sm font-medium truncate">As: {selectedVoice?.name}</span>
                    </button>
                    <div className="flex gap-2">
                         <button onClick={onClose} className="px-4 py-2 bg-gray-700/50 text-white font-semibold rounded-full hover:bg-gray-600/50 transition-colors">
                            Cancel
                        </button>
                         <button onClick={handleSubmit} className="px-4 py-2 bg-cyan-500 text-white font-semibold rounded-full hover:bg-cyan-400 transition-colors disabled:opacity-50" disabled={!content.trim()}>
                            Post
                        </button>
                    </div>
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
        </>
    );
};

export default PostCreationModal;
