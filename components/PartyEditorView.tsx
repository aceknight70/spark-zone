
import React, { useRef, useState, useEffect } from 'react';
import { Party, PartyMember, User } from '../types';
import { PartyWorkshopSection } from '../pages/PartyWorkshopPage';
import { allCharacters, allUsers } from '../mockData';
import UserAvatar from './UserAvatar';


// --- Icons ---
const ArrowLeftIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z" clipRule="evenodd" /></svg>;
const PhotoIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10 text-gray-500"><path fillRule="evenodd" d="M1.5 6a2.25 2.25 0 012.25-2.25h16.5A2.25 2.25 0 0122.5 6v12a2.25 2.25 0 01-2.25 2.25H3.75A2.25 2.25 0 011.5 18V6zM3 16.06V18c0 .414.336.75.75.75h16.5A.75.75 0 0021 18v-1.94l-2.69-2.689a1.5 1.5 0 00-2.12 0l-.88.879.97.97a.75.75 0 11-1.06 1.06l-5.16-5.159a1.5 1.5 0 00-2.12 0L3 16.061zm10.125-7.81a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0z" clipRule="evenodd" /></svg>;
const PlusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" /></svg>;
const TrashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4"><path fillRule="evenodd" d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.795.077-1.58.22-2.365.468a.75.75 0 10.23 1.482l.149-.022.841 10.518A2.75 2.75 0 007.596 19h4.807a2.75 2.75 0 002.742-2.53l.841-10.52.149.023a.75.75 0 00.23-1.482A41.03 41.03 0 0014 4.193v-.443A2.75 2.75 0 0011.25 1h-2.5zM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4zM8.58 7.72a.75.75 0 00-1.5.06l.3 7.5a.75.75 0 101.5-.06l-.3-7.5zm4.34.06a.75.75 0 10-1.5-.06l-.3 7.5a.75.75 0 101.5.06l.3-7.5z" clipRule="evenodd" /></svg>;

// --- Helper Form Components ---
const FormInput: React.FC<{ id: string; name: string; label: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; }> = ({ id, name, label, value, onChange }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
        <input type="text" id={id} name={name} value={value} onChange={onChange} className="w-full bg-gray-800/60 border border-violet-500/30 rounded-md py-2 px-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
    </div>
);
const FormTextarea: React.FC<{ id: string; name: string; label: string; value: string; onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; rows?: number }> = ({ id, name, label, value, onChange, rows = 3 }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
        <textarea id={id} name={name} value={value} onChange={onChange} rows={rows} className="w-full bg-gray-800/60 border border-violet-500/30 rounded-md py-2 px-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none" />
    </div>
);

// --- Section Components ---
const BlueprintSection: React.FC<{ partyData: Party; setPartyData: React.Dispatch<React.SetStateAction<Party>> }> = ({ partyData, setPartyData }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setPartyData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                if (typeof reader.result === 'string') {
                    setPartyData(prev => ({...prev, imageUrl: reader.result as string}));
                }
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="space-y-6 p-4 md:p-8">
            <h2 className="text-xl font-bold text-cyan-400 mb-4 border-b border-violet-500/30 pb-2">Basic Info</h2>
            <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Cover Image</label>
                <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
                <div onClick={() => fileInputRef.current?.click()} className="mt-2 flex justify-center rounded-lg border border-dashed border-violet-500/50 px-6 py-10 bg-gray-800/40 hover:border-violet-400 transition-colors cursor-pointer bg-cover bg-center" style={{backgroundImage: `url(${partyData.imageUrl})`}}>
                    {!partyData.imageUrl && <div className="text-center"><PhotoIcon /><div className="mt-4 flex text-sm text-gray-400"><p className="pl-1">Upload a file</p></div></div>}
                </div>
            </div>
            <FormInput id="name" name="name" label="Party Name / RP Title" value={partyData.name} onChange={handleInputChange} />
            <FormTextarea id="description" name="description" label="Description" value={partyData.description} onChange={handleInputChange} />
             <div className="flex items-center justify-between bg-gray-800/60 p-3 rounded-md">
                <label htmlFor="isPublic" className="text-sm font-medium text-gray-300">Publicly discoverable</label>
                <input type="checkbox" id="isPublic" checked={partyData.isPublic} onChange={(e) => setPartyData(prev => ({...prev, isPublic: e.target.checked}))} className="h-4 w-4 rounded border-gray-300 text-cyan-600 focus:ring-cyan-600" />
            </div>
        </div>
    );
};

const RPDetailsSection: React.FC<{ partyData: Party; setPartyData: React.Dispatch<React.SetStateAction<Party>> }> = ({ partyData, setPartyData }) => {
    const [currentTag, setCurrentTag] = useState('');
    const [currentRole, setCurrentRole] = useState('');

    const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === ' ' || e.key === 'Enter' || e.key === ',') {
            e.preventDefault();
            const newTag = currentTag.trim();
            if (newTag && !(partyData.genreTags || []).includes(newTag)) {
                setPartyData(prev => ({ ...prev, genreTags: [...(prev.genreTags || []), newTag] }));
            }
            setCurrentTag('');
        }
    };
    
    const removeTag = (tagToRemove: string) => {
        setPartyData(prev => ({...prev, genreTags: (prev.genreTags || []).filter(tag => tag !== tagToRemove)}));
    };
    
    const handleRoleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const newRole = currentRole.trim();
            if (newRole && !(partyData.castingCall || []).includes(newRole)) {
                setPartyData(prev => ({ ...prev, castingCall: [...(prev.castingCall || []), newRole] }));
            }
            setCurrentRole('');
        }
    };

    const removeRole = (roleToRemove: string) => {
        setPartyData(prev => ({ ...prev, castingCall: (prev.castingCall || []).filter(role => role !== roleToRemove) }));
    };

    return (
        <div className="space-y-6 p-4 md:p-8">
            <h2 className="text-xl font-bold text-cyan-400 mb-4 border-b border-violet-500/30 pb-2">RP Card Details</h2>
            <div>
                <label htmlFor="rpFormat" className="block text-sm font-medium text-gray-300 mb-2">RP Format</label>
                <select id="rpFormat" value={partyData.rpFormat || 'Group'} onChange={(e) => setPartyData(prev => ({...prev, rpFormat: e.target.value as Party['rpFormat']}))} className="w-full bg-gray-800/60 border border-violet-500/30 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500">
                    <option value="Group">Group</option>
                    <option value="1x1">1x1</option>
                    <option value="Open">Open World</option>
                </select>
            </div>
            <div>
                <label htmlFor="genreTags" className="block text-sm font-medium text-gray-300 mb-2">Genre Tags</label>
                <div className="flex flex-wrap gap-2 mb-2">
                    {(partyData.genreTags || []).map(tag => (
                        <span key={tag} className="flex items-center gap-1 bg-cyan-500/20 text-cyan-300 text-xs font-medium px-2.5 py-1 rounded-full">
                            {tag}
                            <button onClick={() => removeTag(tag)} className="text-cyan-200 hover:text-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-3 h-3"><path d="M2.22 2.22a.75.75 0 011.06 0L8 7.94l4.72-4.72a.75.75 0 111.06 1.06L9.06 8l4.72 4.72a.75.75 0 11-1.06 1.06L8 9.06l-4.72 4.72a.75.75 0 01-1.06-1.06L6.94 8 2.22 3.28a.75.75 0 010-1.06z" /></svg></button>
                        </span>
                    ))}
                </div>
                <input type="text" id="genreTags" value={currentTag} onChange={(e) => setCurrentTag(e.target.value)} onKeyDown={handleTagKeyDown} placeholder="e.g., Fantasy Adventure Mystery" className="w-full bg-gray-800/60 border border-violet-500/30 rounded-md py-2 px-3 text-white placeholder-gray-400" />
            </div>
            <FormTextarea id="rules" name="rules" label="Rules" value={partyData.rules || ''} onChange={(e) => setPartyData(prev => ({...prev, rules: e.target.value}))} />
             <div>
                <label htmlFor="castingCall" className="block text-sm font-medium text-gray-300 mb-2">Casting Call (Open Roles)</label>
                <div className="flex flex-wrap gap-2 mb-2">
                    {(partyData.castingCall || []).map(role => (
                        <span key={role} className="flex items-center gap-1 bg-gray-700 text-gray-300 text-xs font-medium px-2.5 py-1 rounded-full">
                            {role}
                            <button onClick={() => removeRole(role)} className="text-gray-200 hover:text-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-3 h-3"><path d="M2.22 2.22a.75.75 0 011.06 0L8 7.94l4.72-4.72a.75.75 0 111.06 1.06L9.06 8l4.72 4.72a.75.75 0 11-1.06 1.06L8 9.06l-4.72 4.72a.75.75 0 01-1.06-1.06L6.94 8 2.22 3.28a.75.75 0 010-1.06z" /></svg></button>
                        </span>
                    ))}
                </div>
                <input type="text" id="castingCall" value={currentRole} onChange={(e) => setCurrentRole(e.target.value)} onKeyDown={handleRoleKeyDown} placeholder="e.g., '1x Healer' then press Enter" className="w-full bg-gray-800/60 border border-violet-500/30 rounded-md py-2 px-3 text-white placeholder-gray-400" />
            </div>
        </div>
    );
};

const StageSetupSection: React.FC<{ partyData: Party; setPartyData: React.Dispatch<React.SetStateAction<Party>> }> = ({ partyData, setPartyData }) => {
    
    const handleModeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const mode = e.target.value as Party['stage']['mode'];
        setPartyData(prev => ({...prev, stage: {...prev.stage, mode}}));
    };

    const handleTabletopChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPartyData(prev => ({...prev, stage: {...prev.stage, tabletop: {...prev.stage.tabletop!, mapUrl: e.target.value }}}));
    };

    const handlePinnedChange = (charId: number, isPinned: boolean) => {
        setPartyData(prev => {
            const currentPinned = prev.stage.tabletop?.pinnedCharacterIds || [];
            const newPinned = isPinned 
                ? [...currentPinned, charId] 
                : currentPinned.filter(id => id !== charId);
            return {
                ...prev,
                stage: {
                    ...prev.stage,
                    tabletop: {
                        ...prev.stage.tabletop!,
                        pinnedCharacterIds: newPinned,
                    }
                }
            };
        });
    };
    
    return (
         <div className="space-y-6 p-4 md:p-8">
            <h2 className="text-xl font-bold text-cyan-400 mb-4 border-b border-violet-500/30 pb-2">Stage Setup</h2>
            <div>
                <label htmlFor="stage-mode" className="block text-sm font-medium text-gray-300 mb-2">Party Mode</label>
                <select id="stage-mode" value={partyData.stage.mode} onChange={handleModeChange} className="w-full bg-gray-800/60 border border-violet-500/30 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500">
                    <option value="social">Social Lounge</option>
                    <option value="theatre">Theatre / Watch Party</option>
                    <option value="tabletop">Tabletop RPG</option>
                    <option value="live">Live Broadcast</option>
                </select>
            </div>

            {partyData.stage.mode === 'tabletop' && (
                <div className="p-4 bg-gray-800/40 rounded-lg space-y-4 animate-fadeIn">
                     <h3 className="font-semibold text-cyan-300">Tabletop Settings</h3>
                     <FormInput id="mapUrl" name="mapUrl" label="Map Image URL" value={partyData.stage.tabletop?.mapUrl || ''} onChange={handleTabletopChange} />
                     <div>
                         <label className="block text-sm font-medium text-gray-300 mb-2">Pinned Characters</label>
                         <p className="text-xs text-gray-500 mb-2">Select characters to feature in the sidebar.</p>
                         <div className="max-h-40 overflow-y-auto space-y-2 p-2 rounded-md border border-violet-500/30">
                            {allCharacters.map(char => (
                                <div key={char.id} className="flex items-center">
                                    <input 
                                        type="checkbox" 
                                        id={`char-${char.id}`} 
                                        checked={(partyData.stage.tabletop?.pinnedCharacterIds || []).includes(char.id)}
                                        onChange={(e) => handlePinnedChange(char.id, e.target.checked)}
                                        className="h-4 w-4 rounded border-gray-300 text-cyan-600 focus:ring-cyan-600" 
                                    />
                                    <label htmlFor={`char-${char.id}`} className="ml-3 block text-sm text-gray-300">{char.name}</label>
                                </div>
                            ))}
                         </div>
                     </div>
                </div>
            )}
             {partyData.stage.mode === 'live' && (
                <div className="p-4 bg-gray-800/40 rounded-lg space-y-4 animate-fadeIn">
                    <h3 className="font-semibold text-cyan-300">Live Broadcast Settings</h3>
                    <p className="text-sm text-gray-400">This mode allows the host to stream their camera and microphone. No additional setup is needed here.</p>
                </div>
            )}
        </div>
    );
};

const InviteMembersModal: React.FC<{
    isOpen: boolean;
    partyMembers: PartyMember[];
    onClose: () => void;
    onInvite: (members: User[]) => void;
}> = ({ isOpen, partyMembers, onClose, onInvite }) => {
    const [selectedUserIds, setSelectedUserIds] = useState<number[]>([]);
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!isOpen) return;
        const handleClickOutside = (event: MouseEvent) => {
            if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
                onClose();
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen, onClose]);

    const availableUsers = allUsers.filter(u => !partyMembers.some(pm => pm.id === u.id));
    
    const toggleSelection = (userId: number) => {
        setSelectedUserIds(prev => 
            prev.includes(userId) ? prev.filter(id => id !== userId) : [...prev, userId]
        );
    };

    const handleConfirmInvite = () => {
        const usersToInvite = allUsers.filter(u => selectedUserIds.includes(u.id));
        onInvite(usersToInvite);
        setSelectedUserIds([]);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
            <div ref={modalRef} className="w-full max-w-md bg-gray-900 border border-violet-500/50 rounded-lg shadow-xl flex flex-col">
                <div className="p-4 border-b border-violet-500/30">
                    <h2 className="text-xl font-bold text-cyan-400">Invite Members</h2>
                </div>
                <div className="p-4 space-y-3 max-h-80 overflow-y-auto">
                    {availableUsers.length > 0 ? availableUsers.map(user => (
                        <label key={user.id} htmlFor={`invite-${user.id}`} className="flex items-center gap-3 p-2 rounded-md hover:bg-violet-500/10 cursor-pointer">
                            <input
                                id={`invite-${user.id}`}
                                type="checkbox"
                                checked={selectedUserIds.includes(user.id)}
                                onChange={() => toggleSelection(user.id)}
                                className="h-4 w-4 rounded border-gray-300 text-cyan-600 focus:ring-cyan-600 bg-gray-700"
                            />
                            <UserAvatar src={user.avatarUrl} size="10" />
                            <span className="font-semibold text-white">{user.name}</span>
                        </label>
                    )) : (
                        <p className="text-center text-gray-500 py-4">No other users to invite.</p>
                    )}
                </div>
                <div className="p-4 flex justify-end gap-2 border-t border-violet-500/30">
                    <button onClick={onClose} className="px-4 py-2 text-sm font-semibold text-gray-300 bg-gray-700/50 rounded-md hover:bg-gray-700">Cancel</button>
                    <button onClick={handleConfirmInvite} disabled={selectedUserIds.length === 0} className="px-4 py-2 text-sm font-semibold text-white bg-cyan-500 rounded-md hover:bg-cyan-400 disabled:opacity-50">Invite</button>
                </div>
            </div>
        </div>
    );
};

const MembersSection: React.FC<{ partyData: Party; setPartyData: React.Dispatch<React.SetStateAction<Party>> }> = ({ partyData, setPartyData }) => {
    const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);

    const handleRemoveMember = (memberId: number) => {
        if (memberId === partyData.hostId) return; // Can't remove host
        setPartyData(prev => ({
            ...prev,
            members: prev.members.filter(m => m.id !== memberId)
        }));
    };
    
    const handleInviteMembers = (membersToInvite: User[]) => {
        const newMembers: PartyMember[] = membersToInvite.map(user => ({...user, isHost: false}));
        setPartyData(prev => ({
            ...prev,
            members: [...prev.members, ...newMembers]
        }));
        setIsInviteModalOpen(false);
    }
    
    return (
        <div className="p-4 md:p-8 space-y-4">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-cyan-400">Members</h2>
                <button onClick={() => setIsInviteModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-cyan-500/20 border border-cyan-500 text-cyan-300 font-semibold rounded-full hover:bg-cyan-500/30 transition-colors text-sm">
                    <PlusIcon /> Invite
                </button>
            </div>
            <div className="space-y-2">
                {partyData.members.map(member => (
                    <div key={member.id} className="flex justify-between items-center bg-gray-800/60 p-3 rounded-lg">
                        <div className="flex items-center gap-3">
                            <UserAvatar src={member.avatarUrl} size="10" />
                            <div>
                                <p className="font-semibold text-white">{member.name}</p>
                                <p className="text-xs text-gray-400">{member.isHost ? 'Host' : 'Member'}</p>
                            </div>
                        </div>
                        {!member.isHost && (
                            <button onClick={() => handleRemoveMember(member.id)} className="p-1 rounded-md text-gray-400 hover:text-red-400 hover:bg-red-500/20" title="Remove Member">
                                <TrashIcon />
                            </button>
                        )}
                    </div>
                ))}
            </div>
            <InviteMembersModal
                isOpen={isInviteModalOpen}
                partyMembers={partyData.members}
                onClose={() => setIsInviteModalOpen(false)}
                onInvite={handleInviteMembers}
            />
        </div>
    );
};

// --- Main Editor View Component ---

interface PartyEditorViewProps {
    partyData: Party;
    setPartyData: React.Dispatch<React.SetStateAction<Party>>;
    activeSection: PartyWorkshopSection;
    onBack?: () => void;
    onSave: () => void;
}

const PartyEditorView: React.FC<PartyEditorViewProps> = ({ partyData, setPartyData, activeSection, onBack, onSave }) => {
    
    const sectionTitles: Record<PartyWorkshopSection, string> = {
        blueprint: 'Blueprint & RP Details',
        stage: 'Stage Setup',
        members: 'Members',
    };
    
    const renderSection = () => {
        switch (activeSection) {
            case 'blueprint':
                return (
                    <>
                        <BlueprintSection partyData={partyData} setPartyData={setPartyData} />
                        <RPDetailsSection partyData={partyData} setPartyData={setPartyData} />
                    </>
                );
            case 'stage':
                return <StageSetupSection partyData={partyData} setPartyData={setPartyData} />;
            case 'members':
                 return <MembersSection partyData={partyData} setPartyData={setPartyData} />;
            default:
                return null;
        }
    };
    
    return (
        <main className="flex-1 flex flex-col min-w-0 h-full bg-black/20">
            <header className="p-3 border-b border-violet-500/30 flex-shrink-0 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 flex-grow min-w-0">
                    {onBack && (
                         <button onClick={onBack} className="flex items-center gap-1.5 text-white bg-gray-800/60 px-3 py-1.5 rounded-full hover:bg-gray-700/80 transition-colors">
                            <ArrowLeftIcon />
                            <span className="text-sm font-medium md:hidden">Back</span>
                        </button>
                    )}
                    <h2 className="text-xl font-bold text-white truncate">{sectionTitles[activeSection]}</h2>
                </div>
                <button onClick={onSave} className="px-5 py-2 bg-cyan-500 text-white font-semibold rounded-full shadow-lg shadow-cyan-500/30 hover:bg-cyan-400 transform hover:-translate-y-0.5 transition-all duration-200 ease-in-out">
                    Save
                </button>
            </header>
            <div className="flex-1 overflow-y-auto">
                {renderSection()}
            </div>
        </main>
    );
};

export default PartyEditorView;
