
import React, { useState } from 'react';
import { Story, Chapter, LoreEntry } from '../types';
import { allUsers, characters as allCharacters } from '../mockData';
import UserAvatar from './UserAvatar';


// --- Icons ---
const ArrowLeftIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z" clipRule="evenodd" /></svg>;
const PlusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" /></svg>;
const ChapterIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10zm0 5.25a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75a.75.75 0 01-.75-.75z" clipRule="evenodd" /></svg>;
const CastIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path d="M10 8a3 3 0 100-6 3 3 0 000 6zM3.465 14.493a1.23 1.23 0 00.41 1.412A9.957 9.957 0 0010 18c2.31 0 4.438-.784 6.131-2.095a1.23 1.23 0 00.41-1.412A9.995 9.995 0 0010 12c-2.31 0-4.438.784-6.131-2.095z" /></svg>;
const LoreIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path d="M10.75 2.75a.75.75 0 00-1.5 0v8.25a.75.75 0 001.5 0V2.75z" /><path fillRule="evenodd" d="M3.25 3A2.25 2.25 0 001 5.25v9.5A2.25 2.25 0 003.25 17h13.5A2.25 2.25 0 0019 14.75v-9.5A2.25 2.25 0 0016.75 3H3.25zM2.5 5.25c0-.414.336-.75.75-.75h13.5c.414 0 .75.336.75.75v9.5c0 .414-.336.75-.75.75H3.25c-.414 0-.75-.336-.75-.75v-9.5z" clipRule="evenodd" /></svg>;

// --- Sub-components for Tabs ---

const Toggle: React.FC<{ checked: boolean; onChange: () => void }> = ({ checked, onChange }) => (
    <button onClick={(e) => { e.stopPropagation(); onChange(); }} className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors flex-shrink-0 ${checked ? 'bg-cyan-500' : 'bg-gray-600'}`}>
        <span className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${checked ? 'translate-x-5' : 'translate-x-1'}`} />
    </button>
);


const ChapterList: React.FC<{ chapters: Chapter[], activeChapterId: number | null, onSelectChapter: (c: Chapter) => void, onStatusChange: (chapterId: number, status: 'Draft' | 'Published') => void }> = ({ chapters, activeChapterId, onSelectChapter, onStatusChange }) => (
    <nav className="flex-grow overflow-y-auto p-2">
        {chapters.map(chapter => (
            <button
                key={chapter.id}
                onClick={() => onSelectChapter(chapter)}
                className={`w-full text-left px-3 py-2 rounded-md transition-colors flex justify-between items-center ${activeChapterId === chapter.id ? 'bg-violet-500/20 text-white' : 'text-gray-300 hover:bg-gray-800/60'}`}
            >
                <div className="min-w-0">
                    <span className="font-semibold block truncate">{chapter.title}</span>
                    <span className={`text-xs ${chapter.status === 'Published' ? 'text-green-400' : 'text-yellow-400'}`}>{chapter.status}</span>
                </div>
                <div className="flex-shrink-0 pl-2">
                    <Toggle checked={chapter.status === 'Published'} onChange={() => onStatusChange(chapter.id, chapter.status === 'Draft' ? 'Published' : 'Draft')} />
                </div>
            </button>
        ))}
    </nav>
);

const CastList: React.FC<{ cast: Story['cast'], coAuthorIds?: number[] }> = ({ cast, coAuthorIds }) => {
    const castDetails = cast.map(c => ({
        ...c,
        character: allCharacters.find(char => char.id === c.characterId)
    })).filter(c => c.character);
    
    const coAuthors = (coAuthorIds || [])
        .map(id => allUsers.find(u => u.id === id))
        .filter(Boolean);

    return (
        <div className="p-4 space-y-4">
             <div>
                <h3 className="font-bold text-sm uppercase tracking-wider text-gray-400 mb-2">Cast</h3>
                <div className="space-y-3">
                    {castDetails.map(({ character, role }) => (
                        <div key={character!.id} className="flex items-center gap-3 bg-gray-800/40 p-2 rounded-md">
                            <UserAvatar src={character!.imageUrl} size="10" />
                            <div>
                                <p className="font-bold text-white">{character!.name}</p>
                                <p className="text-sm text-cyan-400">{role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
             {coAuthors.length > 0 && (
                <div>
                    <h3 className="font-bold text-sm uppercase tracking-wider text-gray-400 mb-2">Co-Authors</h3>
                    <div className="space-y-3">
                        {coAuthors.map(author => (
                            <div key={author!.id} className="flex items-center gap-3 bg-gray-800/40 p-2 rounded-md">
                                <UserAvatar src={author!.avatarUrl} size="10" />
                                <div>
                                    <p className="font-bold text-white">{author!.name}</p>
                                    <p className="text-sm text-gray-400">Author</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

const Lorebook: React.FC<{ lorebook: LoreEntry[] }> = ({ lorebook }) => {
    const loreByCategory = lorebook.reduce((acc, entry) => {
        const key = entry.category;
        if (!acc[key]) {
            acc[key] = [];
        }
        acc[key].push(entry);
        return acc;
    }, {} as Record<string, LoreEntry[]>);

    return (
        <div className="p-4 space-y-4">
            {Object.entries(loreByCategory).map(([category, entries]) => (
                <div key={category}>
                    <h3 className="font-bold text-sm uppercase tracking-wider text-gray-400 mb-2">{category}</h3>
                    <div className="space-y-1">
                        {/* FIX: Cast `entries` to `LoreEntry[]` to resolve `Property 'map' does not exist on type 'unknown'` error. */}
                        {(entries as LoreEntry[]).map(entry => (
                             <details key={entry.id} className="bg-gray-800/40 p-2 rounded-md cursor-pointer">
                                <summary className="font-semibold text-white">{entry.name}</summary>
                                <p className="text-sm text-gray-300 pt-2 mt-2 border-t border-violet-500/20">{entry.description}</p>
                            </details>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};


type ToolkitTab = 'chapters' | 'cast' | 'lorebook';

interface StoryOutlineSidebarProps {
    story: Story;
    activeChapterId: number | null;
    onSelectChapter: (chapter: Chapter) => void;
    onAddChapter: () => void;
    onExit: () => void;
    onChapterStatusChange: (chapterId: number, newStatus: 'Draft' | 'Published') => void;
}

const StoryOutlineSidebar: React.FC<StoryOutlineSidebarProps> = ({ story, activeChapterId, onSelectChapter, onAddChapter, onExit, onChapterStatusChange }) => {
    const [activeTab, setActiveTab] = useState<ToolkitTab>('chapters');

    const TabButton: React.FC<{ tab: ToolkitTab, icon: React.ReactElement, label: string }> = ({ tab, icon, label }) => (
        <button
            onClick={() => setActiveTab(tab)}
            className={`flex-1 flex flex-col items-center justify-center gap-1 p-2 transition-colors duration-200 hover:bg-violet-500/10 ${activeTab === tab ? 'text-cyan-400' : 'text-gray-400'}`}
        >
            <div className="w-6 h-6">{icon}</div>
            <span className="text-xs font-bold">{label}</span>
        </button>
    );

    return (
        <aside className="w-full md:w-80 flex-shrink-0 bg-gray-900/80 backdrop-blur-sm border-r border-violet-500/30 flex flex-col h-full">
            <header className="p-4 border-b border-violet-500/30 flex justify-between items-center flex-shrink-0">
                <div className="flex items-center gap-2 min-w-0">
                    <button onClick={onExit} className="p-1 rounded-md text-gray-400 hover:bg-gray-700 hover:text-white" title="Exit Workshop">
                        <ArrowLeftIcon />
                    </button>
                    <div className="min-w-0">
                        <h1 className="text-lg font-bold text-white truncate">{story.name}</h1>
                        <p className="text-sm text-gray-400">Story Editor</p>
                    </div>
                </div>
                <button onClick={onAddChapter} className="p-1 rounded-md text-gray-400 hover:bg-gray-700 hover:text-white" title="Add New Chapter">
                    <PlusIcon />
                </button>
            </header>
            
            <div className="flex border-b border-violet-500/30 flex-shrink-0">
                <TabButton tab="chapters" icon={<ChapterIcon />} label="Chapters" />
                <TabButton tab="cast" icon={<CastIcon />} label="Cast" />
                <TabButton tab="lorebook" icon={<LoreIcon />} label="Lorebook" />
            </div>

            <div className="flex-grow overflow-y-auto">
                {activeTab === 'chapters' && <ChapterList chapters={story.chapters} activeChapterId={activeChapterId} onSelectChapter={onSelectChapter} onStatusChange={onChapterStatusChange} />}
                {activeTab === 'cast' && <CastList cast={story.cast} coAuthorIds={story.coAuthorIds} />}
                {activeTab === 'lorebook' && <Lorebook lorebook={story.lorebook} />}
            </div>
        </aside>
    );
};

export default StoryOutlineSidebar;
