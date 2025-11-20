
import React, { useState } from 'react';
import { World, WorldLocation } from '../types';
import { GoogleGenAI, Modality } from '@google/genai';
import LightningBoltIcon from './icons/LightningBoltIcon';

// --- ICONS ---
const PlusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" /></svg>;
const EditIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4"><path d="M5.433 13.917l1.262-3.155A4 4 0 017.58 9.42l6.92-6.918a2.121 2.121 0 013 3l-6.92 6.918c-.383.383-.84.685-1.343.886l-3.154 1.262a.5.5 0 01-.65-.65z" /><path d="M3.5 5.75c0-.69.56-1.25 1.25-1.25H10A.75.75 0 0010 3H4.75A2.75 2.75 0 002 5.75v9.5A2.75 2.75 0 004.75 18h9.5A2.75 2.75 0 0017 15.25V10a.75.75 0 00-1.5 0v5.25c0 .69-.56 1.25-1.25 1.25h-9.5c-.69 0-1.25-.56-1.25-1.25v-9.5z" /></svg>;
const TrashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4"><path fillRule="evenodd" d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.795.077-1.58.22-2.365.468a.75.75 0 10.23 1.482l.149-.022.841 10.518A2.75 2.75 0 007.596 19h4.807a2.75 2.75 0 002.742-2.53l.841-10.52.149.023a.75.75 0 00.23-1.482A41.03 41.03 0 0014 4.193v-.443A2.75 2.75 0 0011.25 1h-2.5zM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4zM8.58 7.72a.75.75 0 00-1.5.06l.3 7.5a.75.75 0 101.5-.06l-.3-7.5zm4.34.06a.75.75 0 10-1.5-.06l-.3 7.5a.75.75 0 101.5.06l.3-7.5z" clipRule="evenodd" /></svg>;

const ChannelEditor: React.FC<{
    channel: Partial<WorldLocation>;
    setChannel: React.Dispatch<React.SetStateAction<Partial<WorldLocation>>>;
    onSave: () => void;
    onCancel: () => void;
    world: World;
}> = ({ channel, setChannel, onSave, onCancel, world }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const generateBackground = async () => {
        if (!channel.name) {
            setError("Please enter a name for the channel first.");
            return;
        }
        setError('');
        setIsLoading(true);

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const prompt = `Generate a background image for a role-playing scene.
            World Name: "${world.name}"
            World Genre: ${world.genreTags.join(', ')}.
            World Synopsis: ${world.synopsis}.
            Channel Name: ${channel.name}.
            Channel Description: ${channel.description || 'A mysterious location.'}.
            The image should be atmospheric, scenic, and suitable as a high-quality background. Avoid including characters or text.`;

            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash-image',
                contents: { parts: [{ text: prompt }] },
                config: { responseModalities: [Modality.IMAGE] },
            });
            
            for (const part of response.candidates?.[0]?.content?.parts || []) {
                if (part.inlineData) {
                    const base64ImageBytes: string = part.inlineData.data;
                    const imageUrl = `data:image/png;base64,${base64ImageBytes}`;
                    setChannel(prev => ({ ...prev, imageUrl }));
                    break;
                }
            }
        } catch (err) {
            console.error("AI generation failed:", err);
            setError("Failed to generate background. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-gray-900/50 p-4 rounded-lg border border-violet-500/30 space-y-4 my-2">
            <input type="text" placeholder="Channel Name" value={channel.name || ''} onChange={(e) => setChannel(prev => ({ ...prev, name: e.target.value }))} className="w-full bg-gray-800 border border-violet-500/30 rounded-md py-2 px-3 text-white" />
            <textarea placeholder="Channel Description" value={channel.description || ''} onChange={(e) => setChannel(prev => ({ ...prev, description: e.target.value }))} rows={2} className="w-full bg-gray-800 border border-violet-500/30 rounded-md py-2 px-3 text-white resize-none" />
            <div className="relative">
                <div className="aspect-video w-full rounded-md bg-gray-800 border border-violet-500/30 bg-cover bg-center" style={{ backgroundImage: channel.imageUrl ? `url(${channel.imageUrl})` : 'none' }}></div>
                <button
                    onClick={generateBackground}
                    disabled={isLoading}
                    className="absolute top-2 right-2 flex items-center gap-1.5 px-3 py-1 bg-cyan-500/20 text-cyan-300 text-xs font-semibold rounded-full border border-cyan-500/50 hover:bg-cyan-500/40 disabled:opacity-50 disabled:cursor-wait"
                >
                    <LightningBoltIcon className="w-4 h-4" />
                    {isLoading ? 'Generating...' : 'Generate Background'}
                </button>
            </div>
             {error && <p className="text-sm text-red-400">{error}</p>}
            <div className="flex justify-end gap-2">
                <button onClick={onCancel} className="px-4 py-2 text-sm font-semibold text-gray-300 bg-gray-700/50 rounded-md hover:bg-gray-700">Cancel</button>
                <button onClick={onSave} className="px-4 py-2 text-sm font-semibold text-white bg-cyan-500 rounded-md hover:bg-cyan-400">Save Channel</button>
            </div>
        </div>
    );
};

interface ChannelsSectionProps {
    worldData: World;
    setWorldData: React.Dispatch<React.SetStateAction<World>>;
}

const ChannelsSection: React.FC<ChannelsSectionProps> = ({ worldData, setWorldData }) => {
    const [editingChannel, setEditingChannel] = useState<Partial<WorldLocation> | null>(null);
    const [editingCategoryIndex, setEditingCategoryIndex] = useState<number | null>(null);
    const [newCategoryName, setNewCategoryName] = useState('');

    const handleEditClick = (channel: WorldLocation, catIndex: number) => {
        setEditingChannel(channel);
        setEditingCategoryIndex(catIndex);
    };

    const handleSaveChannel = () => {
        if (!editingChannel || editingCategoryIndex === null) return;
        setWorldData(prev => {
            const newLocations = [...prev.locations];
            if (editingChannel.id) { // Editing existing
                const channels = newLocations[editingCategoryIndex].channels;
                const channelIndex = channels.findIndex(c => c.id === editingChannel.id);
                channels[channelIndex] = editingChannel as WorldLocation;
            } else { // Adding new
                newLocations[editingCategoryIndex].channels.push({
                    ...editingChannel,
                    id: Date.now(),
                    messages: []
                } as WorldLocation);
            }
            return { ...prev, locations: newLocations };
        });
        setEditingChannel(null);
        setEditingCategoryIndex(null);
    };

    const handleDeleteChannel = (channelId: number, catIndex: number) => {
        setWorldData(prev => {
            const newLocations = [...prev.locations];
            newLocations[catIndex].channels = newLocations[catIndex].channels.filter(c => c.id !== channelId);
            return { ...prev, locations: newLocations };
        });
    };
    
    const handleAddCategory = () => {
        if (!newCategoryName.trim()) return;
        setWorldData(prev => ({
            ...prev,
            locations: [...prev.locations, { category: newCategoryName.trim().toUpperCase(), channels: [] }]
        }));
        setNewCategoryName('');
    }

    return (
        <div className="space-y-6 p-4 md:p-8">
            <div>
                <h2 className="text-xl font-bold text-cyan-400">Channel Management</h2>
                <p className="text-sm text-gray-400">Organize your world into role-playing spaces.</p>
            </div>

            {worldData.locations.map((loc, catIndex) => (
                <div key={catIndex}>
                    <h3 className="font-bold text-sm uppercase tracking-wider text-gray-400 mb-2">{loc.category}</h3>
                    <div className="space-y-2">
                        {loc.channels.map(channel => (
                            <div key={channel.id} className="bg-gray-800/60 p-3 rounded-lg flex justify-between items-center">
                                <div>
                                    <p className="font-semibold text-white"># {channel.name}</p>
                                    <p className="text-xs text-gray-400 truncate">{channel.description}</p>
                                </div>
                                <div className="flex items-center gap-2 flex-shrink-0">
                                    <button onClick={() => handleEditClick(channel, catIndex)} className="p-1 rounded-md text-gray-400 hover:text-white hover:bg-violet-500/20"><EditIcon /></button>
                                    <button onClick={() => handleDeleteChannel(channel.id, catIndex)} className="p-1 rounded-md text-gray-400 hover:text-red-400 hover:bg-red-500/20"><TrashIcon /></button>
                                </div>
                            </div>
                        ))}
                        {editingCategoryIndex === catIndex && editingChannel && <ChannelEditor channel={editingChannel} setChannel={setEditingChannel} onSave={handleSaveChannel} onCancel={() => {setEditingChannel(null); setEditingCategoryIndex(null);}} world={worldData} />}
                        <button onClick={() => { setEditingCategoryIndex(catIndex); setEditingChannel({}); }} className="w-full text-left text-sm flex items-center gap-2 p-2 rounded-md text-cyan-400 hover:bg-cyan-500/10">
                            <PlusIcon /> Add Channel
                        </button>
                    </div>
                </div>
            ))}
            
            <div className="pt-4 border-t border-violet-500/30">
                <h3 className="font-bold text-sm uppercase tracking-wider text-gray-400 mb-2">New Category</h3>
                 <div className="flex gap-2">
                    <input type="text" value={newCategoryName} onChange={(e) => setNewCategoryName(e.target.value)} placeholder="e.g., THE CAPITAL CITY" className="flex-grow bg-gray-800 border border-violet-500/30 rounded-md py-2 px-3 text-white" />
                    <button onClick={handleAddCategory} className="px-4 py-2 text-sm font-semibold text-white bg-cyan-500 rounded-md hover:bg-cyan-400">Add</button>
                </div>
            </div>

        </div>
    );
};

export default ChannelsSection;
