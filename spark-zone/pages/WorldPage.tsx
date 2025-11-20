

import React, { useState, useEffect } from 'react';
import { World, WorldLocation, UserCreation, User } from '../types';
import GroupChatView from '../components/GroupChatView';
import WorldSidebar from '../components/WorldSidebar';

interface WorldPageProps {
    world: World;
    onExit: () => void;
    onSendGroupMessage: (worldId: number, locationId: number, text: string, character?: UserCreation) => void;
    userCreations: UserCreation[];
    onStartConversation: (userId: number) => void;
    currentUser: User;
}

const EmptyChatView: React.FC = () => (
    <div className="flex-grow flex items-center justify-center text-gray-400 h-full bg-black/20">
        <p>Select a channel to start role-playing.</p>
    </div>
);

const WorldPage: React.FC<WorldPageProps> = ({ world, onExit, onSendGroupMessage, userCreations, onStartConversation, currentUser }) => {
    const initialLocationId = world.locations?.[0]?.channels?.[0]?.id ?? null;
    const [activeLocationId, setActiveLocationId] = useState<number | null>(initialLocationId);

    // This ensures that if the world prop changes (e.g., messages updated), we get the fresh location object.
    const activeLocation = activeLocationId != null
        ? world.locations.flatMap(cat => cat.channels).find(chan => chan.id === activeLocationId)
        : null;

    // For mobile view, determines if chat is open or sidebar.
    const [isChatVisible, setIsChatVisible] = useState(!!initialLocationId);

    const handleSelectLocation = (location: WorldLocation) => {
        setActiveLocationId(location.id);
        setIsChatVisible(true); // Switch to chat view on mobile
    };
    
    // When the world data changes, if the active location no longer exists (e.g., was deleted), reset it.
    useEffect(() => {
        if (activeLocationId !== null) {
            const locationExists = world.locations.some(cat => cat.channels.some(chan => chan.id === activeLocationId));
            if (!locationExists) {
                setActiveLocationId(null);
                setIsChatVisible(false);
            }
        }
    }, [world, activeLocationId]);


    return (
        <div className="flex h-screen w-full bg-black bg-gradient-to-tr from-black via-[#010619] to-blue-900/20 text-gray-100 font-sans">
            {/* Mobile View Logic: Show either chat or sidebar */}
            <div className="md:hidden w-full h-full">
                {isChatVisible && activeLocation ? (
                     <GroupChatView 
                        key={activeLocation.id} 
                        location={activeLocation} 
                        world={world}
                        onBack={() => setIsChatVisible(false)}
                        onSendMessage={onSendGroupMessage}
                        userCreations={userCreations}
                    />
                ) : (
                    <WorldSidebar
                        world={world}
                        activeLocationId={activeLocationId ?? -1}
                        onSelectLocation={handleSelectLocation}
                        onExit={onExit}
                        onStartConversation={onStartConversation}
                        currentUser={currentUser}
                    />
                )}
            </div>

            {/* Desktop View Logic: Show both side-by-side */}
            <div className="hidden md:flex flex-1 min-w-0 h-full">
                <WorldSidebar
                    world={world}
                    activeLocationId={activeLocationId ?? -1}
                    onSelectLocation={handleSelectLocation}
                    onExit={onExit}
                    onStartConversation={onStartConversation}
                    currentUser={currentUser}
                />
                <div className="flex-1 flex flex-col min-w-0">
                     {activeLocation ? (
                        <GroupChatView 
                            key={activeLocation.id} 
                            location={activeLocation} 
                            world={world}
                            onSendMessage={onSendGroupMessage}
                            userCreations={userCreations}
                        />
                    ) : (
                        <EmptyChatView />
                    )}
                </div>
            </div>
        </div>
    );
};

export default WorldPage;