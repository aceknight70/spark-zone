import React, { useMemo, useRef } from 'react';
import { Chapter } from '../types';

// --- Icons ---
const ArrowLeftIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z" clipRule="evenodd" /></svg>;
const BoldIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M4.25 5.5a.75.75 0 000 1.5h3.5a.75.75 0 000-1.5h-3.5zm0 4a.75.75 0 000 1.5h5.5a.75.75 0 000-1.5h-5.5zm0 4a.75.75 0 000 1.5h3.5a.75.75 0 000-1.5h-3.5zM12.5 5a.75.75 0 01.75.75v8.5a.75.75 0 01-1.5 0v-8.5a.75.75 0 01.75-.75z" clipRule="evenodd" transform="skewX(-15)" /></svg>;
const ItalicIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M7 4.75A.75.75 0 017.75 4h5.5a.75.75 0 010 1.5h-1.37l-2.023 8.5H12a.75.75 0 010 1.5H6.25a.75.75 0 010-1.5h1.37l2.023-8.5H8a.75.75 0 01-.75-.75z" clipRule="evenodd" /></svg>;

interface StoryEditorViewProps {
    chapter: Chapter;
    onChapterUpdate: (field: 'title' | 'content', value: string) => void;
    onBack?: () => void;
    onSave: () => void;
}

const StoryEditorView: React.FC<StoryEditorViewProps> = ({ chapter, onChapterUpdate, onBack, onSave }) => {
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const { wordCount, charCount } = useMemo(() => {
        const content = chapter.content || '';
        const words = content.trim().split(/\s+/).filter(Boolean).length;
        return {
            wordCount: content.trim() === '' ? 0 : words,
            charCount: content.length,
        };
    }, [chapter.content]);

    const applyMarkdown = (format: 'bold' | 'italic') => {
        const textarea = textareaRef.current;
        if (!textarea) return;

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const selectedText = textarea.value.substring(start, end);
        const markers = format === 'bold' ? '**' : '*';
        const newText = `${textarea.value.substring(0, start)}${markers}${selectedText}${markers}${textarea.value.substring(end)}`;

        onChapterUpdate('content', newText);

        // Re-focus and set cursor position after state update
        setTimeout(() => {
            textarea.focus();
            const newCursorPos = start + markers.length;
            textarea.setSelectionRange(newCursorPos, newCursorPos + selectedText.length);
        }, 0);
    };

    return (
        <main className="flex-1 flex flex-col min-w-0 h-full bg-black/20">
            <header className="p-3 border-b border-violet-500/30 flex-shrink-0 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 flex-grow min-w-0">
                    {onBack && (
                        <button onClick={onBack} className="p-2 -ml-2 rounded-md text-gray-300 hover:text-white transition-colors" aria-label="Back">
                            <ArrowLeftIcon />
                        </button>
                    )}
                    <input
                        type="text"
                        value={chapter.title}
                        onChange={(e) => onChapterUpdate('title', e.target.value)}
                        placeholder="Chapter Title"
                        className="w-full bg-transparent text-2xl font-bold text-white focus:outline-none truncate"
                    />
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                    <button onClick={() => applyMarkdown('bold')} className="p-2 rounded-md text-gray-400 hover:bg-gray-800 hover:text-white" title="Bold">
                        <BoldIcon />
                    </button>
                    <button onClick={() => applyMarkdown('italic')} className="p-2 rounded-md text-gray-400 hover:bg-gray-800 hover:text-white" title="Italic">
                        <ItalicIcon />
                    </button>
                </div>
            </header>
            <div className="flex-1 overflow-y-auto p-4 md:p-8">
                <textarea
                    ref={textareaRef}
                    value={chapter.content}
                    onChange={(e) => onChapterUpdate('content', e.target.value)}
                    placeholder="Let the story flow..."
                    className="w-full h-full bg-transparent text-lg text-gray-300 focus:outline-none resize-none leading-relaxed"
                />
            </div>
            <footer className="p-3 border-t border-violet-500/30 flex-shrink-0 bg-gray-900/50 flex justify-between items-center">
                <div className="text-sm text-gray-400">
                    <span>{wordCount} words</span>
                    <span className="mx-2">|</span>
                    <span>{charCount} characters</span>
                </div>
                <button
                    onClick={onSave}
                    className="px-5 py-2.5 bg-cyan-500 text-white font-semibold rounded-full shadow-lg shadow-cyan-500/30 hover:bg-cyan-400 transform hover:-translate-y-0.5 transition-all duration-300 ease-in-out">
                    Save & Exit
                </button>
            </footer>
        </main>
    );
};

export default StoryEditorView;