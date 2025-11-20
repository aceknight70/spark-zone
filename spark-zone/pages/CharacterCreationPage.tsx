
import React, { useState, useEffect } from 'react';
import { Character } from '../types';
import LightningBoltIcon from '../components/icons/LightningBoltIcon';
import CharacterAiGeneratorModal from '../components/CharacterAiGeneratorModal';

// --- Icons ---
const ArrowLeftIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z" clipRule="evenodd" /></svg>;
const PhotoIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10 text-gray-500"><path fillRule="evenodd" d="M1.5 6a2.25 2.25 0 012.25-2.25h16.5A2.25 2.25 0 0122.5 6v12a2.25 2.25 0 01-2.25 2.25H3.75A2.25 2.25 0 011.5 18V6zM3 16.06V18c0 .414.336.75.75.75h16.5A.75.75 0 0021 18v-1.94l-2.69-2.689a1.5 1.5 0 00-2.12 0l-.88.879.97.97a.75.75 0 11-1.06 1.06l-5.16-5.159a1.5 1.5 0 00-2.12 0L3 16.061zm10.125-7.81a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0z" clipRule="evenodd" /></svg>;
const XMarkIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" /></svg>;
const ChevronDownIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M5.22 8.22a.75.75 0 011.06 0L10 11.94l3.72-3.72a.75.75 0 111.06 1.06l-4.25 4.25a.75.75 0 01-1.06 0L5.22 9.28a.75.75 0 010-1.06z" clipRule="evenodd" /></svg>;
const PlusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" /></svg>;

// --- Helper Components ---

type KeyValue = { key: string; value: string };

const FormInput: React.FC<{ id: string; label: string; placeholder?: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }> = 
({ id, label, placeholder, value, onChange }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
        <input type="text" id={id} value={value} onChange={onChange} placeholder={placeholder} className="w-full bg-gray-800/60 border border-violet-500/30 rounded-md py-2 px-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
    </div>
);

const FormTextarea: React.FC<{ id: string; label: string; placeholder?: string; value: string; rows?: number; onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void }> =
({ id, label, placeholder, value, rows=3, onChange }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
        <textarea id={id} value={value} onChange={onChange} placeholder={placeholder} rows={rows} className="w-full bg-gray-800/60 border border-violet-500/30 rounded-md py-2 px-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
    </div>
);

const AccordionItem: React.FC<{ title: string; children: React.ReactNode; isOpen: boolean; onToggle: () => void; rightContent?: React.ReactNode; }> = ({ title, children, isOpen, onToggle, rightContent }) => (
    <div className="border-b border-violet-500/30 last:border-b-0">
        <button onClick={onToggle} className="w-full flex justify-between items-center p-4 text-left hover:bg-violet-500/10 transition-colors">
            <h3 className="text-xl font-bold text-cyan-400">{title}</h3>
            <div className="flex items-center gap-4">
                {rightContent}
                <ChevronDownIcon className={`w-6 h-6 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </div>
        </button>
        <div className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-[5000px]' : 'max-h-0'}`}>
            <div className="p-6 bg-black/20 space-y-6">
                {children}
            </div>
        </div>
    </div>
);


const defaultCharacter: Partial<Character> = {
    type: 'Character',
    name: '',
    epithet: '',
    tagline: '',
    archetypeTags: [],
    imageUrl: 'https://images.unsplash.com/photo-1518584346522-3e3203b45e5a?q=80&w=800&auto=format&fit=crop',
    appearance: '',
    physicalDetails: {},
    personality: {
        description: '',
        traits: [],
        quirks: []
    },
    backstory: '',
    abilities: [],
    gallery: { images: [] },
};


interface CharacterCreationPageProps {
    characterToEdit?: Character;
    onExit: () => void;
    onSave: (characterData: Omit<Character, 'id' | 'status'> | Character) => void;
}

const CharacterCreationPage: React.FC<CharacterCreationPageProps> = ({ characterToEdit, onExit, onSave }) => {
    const isEditing = !!characterToEdit;
    const [character, setCharacter] = useState<Partial<Character>>(
        characterToEdit ? { ...defaultCharacter, ...characterToEdit } : defaultCharacter
    );
    const [physicalDetails, setPhysicalDetails] = useState<KeyValue[]>(
        characterToEdit ? Object.entries(characterToEdit.physicalDetails || {}).map(([key, value]) => ({ key, value })) : []
    );
    const [openSections, setOpenSections] = useState<string[]>(['spark']);
    const [isAiModalOpen, setIsAiModalOpen] = useState(false);
    const [isFocusMode, setIsFocusMode] = useState(false);
    
    // --- Tag Inputs ---
    const [currentArchetypeTag, setCurrentArchetypeTag] = useState('');
    const [currentQuirk, setCurrentQuirk] = useState('');
    
    // --- Generic Handlers ---
    const handleNestedChange = <T,>(section: keyof Character, field: keyof T, value: any) => {
        setCharacter(prev => ({
            ...prev,
            [section]: {
                ...(prev[section] as object),
                [field]: value,
            }
        }));
    };
    
    // --- Section Toggling ---
    const toggleSection = (sectionName: string) => {
        setOpenSections(prev => 
            prev.includes(sectionName)
                ? prev.filter(s => s !== sectionName)
                : [...prev, sectionName]
        );
    };

    // --- Tag Handlers ---
    const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, tagType: 'archetypeTags' | 'quirks') => {
        if (e.key === ' ' || e.key === 'Enter' || e.key === ',') {
            e.preventDefault();
            const value = (e.target as HTMLInputElement).value.trim();
            if (tagType === 'archetypeTags') {
                if (value && !(character.archetypeTags || []).includes(value)) {
                    setCharacter(p => ({ ...p, archetypeTags: [...(p.archetypeTags || []), value] }));
                }
                setCurrentArchetypeTag('');
            } else if (tagType === 'quirks') {
                 if (value && !(character.personality?.quirks || []).includes(value)) {
                    handleNestedChange('personality', 'quirks', [...(character.personality?.quirks || []), value]);
                 }
                 setCurrentQuirk('');
            }
        }
    };
    const removeTag = (tagToRemove: string, tagType: 'archetypeTags' | 'quirks') => {
         if (tagType === 'archetypeTags') {
            setCharacter(p => ({...p, archetypeTags: (p.archetypeTags || []).filter(tag => tag !== tagToRemove)}));
         } else if (tagType === 'quirks') {
            handleNestedChange('personality', 'quirks', (character.personality?.quirks || []).filter(q => q !== tagToRemove));
         }
    };

    // --- Dynamic List Handlers ---
    const updateListItem = (listName: 'abilities' | 'traits', index: number, field: string, value: any) => {
        if (listName === 'traits') {
            const traits = [...(character.personality?.traits || [])];
            traits[index] = { ...traits[index], [field]: value };
            handleNestedChange('personality', 'traits', traits);
        } else { // abilities
            const list = [...(character[listName] || [])];
            list[index] = { ...list[index], [field]: value };
            setCharacter(prev => ({ ...prev, [listName]: list }));
        }
    };
    const addListItem = (listName: 'abilities' | 'traits', newItem: any) => {
        if (listName === 'traits') {
            handleNestedChange('personality', 'traits', [...(character.personality?.traits || []), newItem]);
        } else { // abilities
            setCharacter(prev => ({ ...prev, [listName]: [...(prev[listName] || []), newItem] }));
        }
    };
    const removeListItem = (listName: 'abilities' | 'traits', index: number) => {
        if (listName === 'traits') {
             handleNestedChange('personality', 'traits', (character.personality?.traits || []).filter((_, i) => i !== index));
        } else { // abilities
            setCharacter(prev => ({ ...prev, [listName]: (prev[listName] || []).filter((_, i) => i !== index) }));
        }
    };


    // --- Image Handlers ---
    const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files;
        if (!files) return;
        
        Array.from(files).forEach((file: File) => {
            const reader = new FileReader();
            reader.onloadend = () => {
                if (typeof reader.result === 'string') {
                    handleNestedChange('gallery', 'images', [...(character.gallery?.images || []), reader.result]);
                }
            };
            reader.readAsDataURL(file);
        });
    };
    const removeGalleryImage = (index: number) => {
         handleNestedChange('gallery', 'images', (character.gallery?.images || []).filter((_, i) => i !== index));
    };


    const handleSave = () => {
        if (!character.name) {
            alert("Character name is required.");
            toggleSection('spark');
            return;
        }
        
        const finalCharacterData = {
            ...character,
            physicalDetails: physicalDetails.reduce((acc, { key, value }) => {
                if (key) acc[key] = value;
                return acc;
            }, {} as { [key: string]: string }),
        };

        onSave(finalCharacterData as Character);
    };

    const handleAiGenerate = (data: { name: string; epithet: string; tagline: string; archetypeTags: string[] }) => {
        setCharacter(prev => ({...prev, ...data}));
    };

    return (
        <div className="min-h-screen container mx-auto px-0 md:px-4 py-8 animate-fadeIn">
             <div className="flex items-center mb-6 px-4">
                <button onClick={onExit} className="p-2 mr-2 rounded-full hover:bg-gray-800 transition-colors" aria-label="Back to workshop">
                    <ArrowLeftIcon />
                </button>
                <h1 className="text-3xl font-bold text-white">{isEditing ? 'Character Workshop' : 'Create New Character'}</h1>
            </div>

            <div className="bg-gray-900/50 border border-violet-500/30 rounded-lg max-w-4xl mx-auto overflow-hidden">
                
                {/* --- ACCORDION --- */}
                <AccordionItem title="The Spark" isOpen={openSections.includes('spark')} onToggle={() => toggleSection('spark')} rightContent={
                    <button onClick={(e) => { e.stopPropagation(); setIsAiModalOpen(true); }} className="flex items-center gap-2 px-3 py-1.5 bg-cyan-500/20 border border-cyan-500 text-cyan-300 font-semibold rounded-full hover:bg-cyan-500/30 transition-colors text-sm">
                        <LightningBoltIcon className="w-4 h-4" /> Generate with AI
                    </button>
                }>
                    <div className="grid md:grid-cols-2 gap-6">
                        <FormInput id="char-name" label="Name" placeholder="Kaelen" value={character.name || ''} onChange={(e) => setCharacter(p => ({ ...p, name: e.target.value }))} />
                        <FormInput id="char-epithet" label="Epithet" placeholder="the Shadow Rogue" value={character.epithet || ''} onChange={(e) => setCharacter(p => ({ ...p, epithet: e.target.value }))} />
                        <div className="md:col-span-2">
                           <FormInput id="char-tagline" label="Tagline" placeholder="A rogue who trusts his daggers more than people." value={character.tagline || ''} onChange={(e) => setCharacter(p => ({ ...p, tagline: e.target.value }))} />
                        </div>
                         <div className="md:col-span-2">
                            <label htmlFor="archetype-tags" className="block text-sm font-medium text-gray-300 mb-2">Archetype Tags</label>
                            <div className="flex flex-wrap gap-2 mb-2">
                                {(character.archetypeTags || []).map(tag => (
                                    <span key={tag} className="flex items-center gap-1 bg-cyan-500/20 text-cyan-300 text-xs font-medium px-2.5 py-1 rounded-full">
                                        {tag}
                                        <button onClick={() => removeTag(tag, 'archetypeTags')} className="text-cyan-200 hover:text-white">
                                            <XMarkIcon />
                                        </button>
                                    </span>
                                ))}
                            </div>
                            <input type="text" id="archetype-tags" value={currentArchetypeTag} onChange={(e) => setCurrentArchetypeTag(e.target.value)} onKeyDown={(e) => handleTagKeyDown(e, 'archetypeTags')} placeholder="e.g., Rogue Anti-Hero Fantasy" className="w-full bg-gray-800/60 border border-violet-500/30 rounded-md py-2 px-3 text-white" />
                        </div>
                    </div>
                </AccordionItem>
                
                <AccordionItem title="The Blueprint" isOpen={openSections.includes('blueprint')} onToggle={() => toggleSection('blueprint')}>
                    {/* Appearance */}
                    <h4 className="text-lg font-bold text-white mb-4 border-l-4 border-cyan-400 pl-3">Appearance</h4>
                    <FormTextarea id="appearance" label="Physical Description" rows={5} value={character.appearance || ''} onChange={e => setCharacter(p => ({...p, appearance: e.target.value}))} placeholder="Describe your character's features, clothing, and general presence." />
                    
                    {/* Physical Details */}
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Vitals</label>
                        <div className="space-y-2">
                            {physicalDetails.map((item, index) => (
                                <div key={index} className="flex items-center gap-2">
                                    <input type="text" value={item.key} onChange={e => { const newDetails = [...physicalDetails]; newDetails[index].key = e.target.value; setPhysicalDetails(newDetails); }} placeholder="Attribute (e.g., Age)" className="flex-1 bg-gray-800/60 border border-violet-500/30 rounded-md py-1 px-2 text-white" />
                                    <input type="text" value={item.value} onChange={e => { const newDetails = [...physicalDetails]; newDetails[index].value = e.target.value; setPhysicalDetails(newDetails); }} placeholder="Value (e.g., 28)" className="flex-1 bg-gray-800/60 border border-violet-500/30 rounded-md py-1 px-2 text-white" />
                                    <button onClick={() => setPhysicalDetails(physicalDetails.filter((_, i) => i !== index))} className="p-1.5 text-red-400 hover:bg-red-500/20 rounded-full"><XMarkIcon /></button>
                                </div>
                            ))}
                        </div>
                         <button onClick={() => setPhysicalDetails([...physicalDetails, { key: '', value: '' }])} className="mt-2 flex items-center gap-1 text-sm font-semibold text-cyan-400 hover:text-cyan-300">
                           <PlusIcon /> Add Detail
                        </button>
                    </div>

                    {/* Personality */}
                    <h4 className="text-lg font-bold text-white mb-4 mt-8 border-l-4 border-cyan-400 pl-3">Personality</h4>
                    <FormTextarea id="personality-desc" label="Personality Overview" rows={4} value={character.personality?.description || ''} onChange={e => handleNestedChange('personality', 'description', e.target.value)} placeholder="Describe the core of your character's personality." />

                    {/* Traits */}
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Personality Traits (Sliders)</label>
                        <div className="space-y-4">
                            {(character.personality?.traits || []).map((trait, index) => (
                                <div key={index} className="bg-gray-800/60 p-3 rounded-md border border-violet-500/30">
                                    <div className="grid grid-cols-2 gap-2 mb-2">
                                        <input type="text" value={trait.labels[0]} onChange={e => updateListItem('traits', index, 'labels', [e.target.value, trait.labels[1]])} placeholder="Left Label (e.g., Cautious)" className="bg-gray-700 p-1 rounded-md text-xs text-center" />
                                        <input type="text" value={trait.labels[1]} onChange={e => updateListItem('traits', index, 'labels', [trait.labels[0], e.target.value])} placeholder="Right Label (e.g., Reckless)" className="bg-gray-700 p-1 rounded-md text-xs text-center" />
                                    </div>
                                    <input type="text" value={trait.name} onChange={e => updateListItem('traits', index, 'name', e.target.value)} placeholder="Trait Name (e.g., Approach)" className="w-full text-center font-bold mb-1 bg-transparent" />
                                    <input type="range" min="0" max="100" value={trait.value} onChange={e => updateListItem('traits', index, 'value', parseInt(e.target.value))} className="w-full" />
                                    <button onClick={() => removeListItem('traits', index)} className="text-red-400 text-xs hover:underline mt-2">Remove Trait</button>
                                </div>
                            ))}
                        </div>
                        <button onClick={() => addListItem('traits', { name: '', value: 50, labels: ['', ''] })} className="mt-2 flex items-center gap-1 text-sm font-semibold text-cyan-400 hover:text-cyan-300">
                           <PlusIcon /> Add Trait
                        </button>
                    </div>
                    
                     {/* Quirks */}
                    <div>
                        <label htmlFor="quirks" className="block text-sm font-medium text-gray-300 mb-2">Quirks & Habits</label>
                        <div className="flex flex-wrap gap-2 mb-2">
                             {(character.personality?.quirks || []).map(quirk => (
                                <span key={quirk} className="flex items-center gap-1 bg-gray-700/80 text-gray-300 text-xs font-medium px-2.5 py-1 rounded-full">
                                    {quirk}
                                    <button onClick={() => removeTag(quirk, 'quirks')} className="text-gray-400 hover:text-white"><XMarkIcon /></button>
                                </span>
                            ))}
                        </div>
                        <input type="text" id="quirks" value={currentQuirk} onChange={(e) => setCurrentQuirk(e.target.value)} onKeyDown={(e) => handleTagKeyDown(e, 'quirks')} placeholder="e.g., Taps fingers when impatient" className="w-full bg-gray-800/60 border border-violet-500/30 rounded-md py-2 px-3 text-white" />
                    </div>

                     {/* Backstory */}
                    <h4 className="text-lg font-bold text-white mb-4 mt-8 border-l-4 border-cyan-400 pl-3">Backstory</h4>
                    <div className="relative">
                        <FormTextarea id="backstory" label="Backstory" rows={10} value={character.backstory || ''} onChange={e => setCharacter(p => ({...p, backstory: e.target.value}))} placeholder="Tell your character's story..." />
                        <button onClick={() => setIsFocusMode(true)} className="absolute top-0 right-0 m-1 px-2 py-1 text-xs text-gray-300 hover:text-white bg-gray-700/50 rounded-md">Focus Mode</button>
                    </div>

                    {/* Abilities */}
                    <h4 className="text-lg font-bold text-white mb-4 mt-8 border-l-4 border-cyan-400 pl-3">Abilities & Skills</h4>
                     <div className="space-y-4">
                        {(character.abilities || []).map((ability, index) => (
                             <div key={index} className="bg-gray-800/60 p-3 rounded-md border border-violet-500/30">
                                 <div className="flex justify-between items-center mb-2">
                                    <input type="text" value={ability.name} onChange={e => updateListItem('abilities', index, 'name', e.target.value)} placeholder="Ability Name" className="font-bold text-lg bg-transparent flex-grow text-white" />
                                    <button onClick={() => removeListItem('abilities', index)} className="p-1.5 text-red-400 hover:bg-red-500/20 rounded-full"><XMarkIcon /></button>
                                 </div>
                                <textarea value={ability.description} onChange={e => updateListItem('abilities', index, 'description', e.target.value)} placeholder="Description" rows={2} className="w-full bg-transparent text-sm text-gray-400 resize-none" />
                             </div>
                        ))}
                     </div>
                     <button onClick={() => addListItem('abilities', { name: '', description: '' })} className="mt-2 flex items-center gap-1 text-sm font-semibold text-cyan-400 hover:text-cyan-300">
                        <PlusIcon /> Add Ability
                    </button>

                </AccordionItem>
                
                 <AccordionItem title="Gallery" isOpen={openSections.includes('gallery')} onToggle={() => toggleSection('gallery')}>
                     <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Moodboard Images</label>
                        <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
                             {(character.gallery?.images || []).map((img, index) => (
                                <div key={index} className="relative group aspect-square">
                                    <img src={img} className="w-full h-full object-cover rounded-md" />
                                    <button onClick={() => removeGalleryImage(index)} className="absolute top-1 right-1 p-1 bg-black/50 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity">
                                        <XMarkIcon />
                                    </button>
                                </div>
                            ))}
                             <label className="flex flex-col items-center justify-center aspect-square border-2 border-dashed border-violet-500/50 rounded-md cursor-pointer hover:bg-violet-500/10">
                                <PhotoIcon className="w-8 h-8 text-gray-500" />
                                <span className="mt-2 text-xs text-gray-400">Add Image</span>
                                <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="hidden" />
                            </label>
                        </div>
                    </div>
                 </AccordionItem>
                
            </div>
            
            <div className="mt-8 text-center">
                <button onClick={handleSave} className="px-8 py-3 bg-cyan-500 text-white font-semibold rounded-full shadow-lg shadow-cyan-500/30 hover:bg-cyan-400 transform hover:-translate-y-1 transition-all duration-300 ease-in-out">
                    {isEditing ? 'Save Changes' : 'Create Character'}
                </button>
            </div>

            {/* AI Generator Modal */}
            <CharacterAiGeneratorModal isOpen={isAiModalOpen} onClose={() => setIsAiModalOpen(false)} onGenerate={handleAiGenerate} />
            
            {/* Backstory Focus Mode */}
            {isFocusMode && (
                <div className="fixed inset-0 z-50 bg-gray-900/95 backdrop-blur-sm p-4 md:p-12 animate-fadeIn">
                    <div className="h-full w-full max-w-4xl mx-auto flex flex-col">
                        <h2 className="text-2xl font-bold text-cyan-400 mb-4">Backstory Focus Mode</h2>
                        <textarea
                            value={character.backstory || ''}
                            onChange={e => setCharacter(p => ({...p, backstory: e.target.value}))}
                            className="flex-grow w-full bg-gray-900 border border-violet-500/30 rounded-md p-4 text-lg text-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none leading-relaxed"
                        />
                        <button onClick={() => setIsFocusMode(false)} className="mt-4 px-6 py-2 bg-cyan-500 text-white font-semibold rounded-full self-center">
                            Exit Focus Mode
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CharacterCreationPage;
