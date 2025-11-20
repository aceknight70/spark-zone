

import React from 'react';
import { DiscoverableItem } from '../types';

const MessageIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M10 2c-4.418 0-8 3.134-8 7 0 2.444 1.206 4.634 3.09 5.982.257.185.334.502.213.766l-1.06 1.768a.75.75 0 001.28.766l1.23-2.05a.75.75 0 01.62-.358 10.42 10.42 0 002.83 0 .75.75 0 01.62.358l1.23 2.05a.75.75 0 001.28-.766l-1.06-1.768a.75.75 0 01.213-.766A7.96 7.96 0 0018 9c0-3.866-3.582-7-8-7z" clipRule="evenodd" /></svg>;

interface DiscoveryCardProps {
    item: DiscoverableItem;
    onClick?: () => void;
    onStartConversation: (userId: number) => void;
    currentUserId: number;
}

const DiscoveryCard: React.FC<DiscoveryCardProps> = ({ item, onClick, onStartConversation, currentUserId }) => {
    // Re-using a similar color map for consistency
    const typeColorMap: Record<DiscoverableItem['type'], string> = {
        Character: 'bg-cyan-500/80',
        World: 'bg-violet-500/80',
        Story: 'bg-emerald-500/80',
        'RP Card': 'bg-indigo-500/80',
    };
    
    const color = typeColorMap[item.type] || 'bg-gray-500/80';
    const isOwn = item.authorId === currentUserId;
    
    const content = (
        <>
            <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-3 text-white w-full flex justify-between items-end">
                <div className="min-w-0">
                    <span className={`text-xs font-bold px-2 py-1 rounded-full mb-1 inline-block ${color}`}>
                        {item.type}
                    </span>
                    <h3 className="font-bold truncate">{item.title}</h3>
                    <p className="text-sm text-gray-300 truncate">by {item.author}</p>
                </div>
                 {!isOwn && onStartConversation && (
                    <button
                        onClick={(e) => { e.stopPropagation(); onStartConversation(item.authorId); }}
                        className="flex-shrink-0 ml-2 p-1.5 rounded-full bg-black/40 hover:bg-cyan-500/50 transition-colors"
                        aria-label={`Message ${item.author}`}
                    >
                        <MessageIcon />
                    </button>
                )}
            </div>
        </>
    );

    const commonClasses = "w-full aspect-[3/4] rounded-lg overflow-hidden relative group border border-violet-500/30 text-left";

    if (onClick) {
        return (
            <button onClick={onClick} className={`${commonClasses} cursor-pointer`}>
                {content}
            </button>
        );
    }

    return (
        <div className={commonClasses}>
            {content}
        </div>
    );
};

export default DiscoveryCard;
