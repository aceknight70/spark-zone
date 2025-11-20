
import React from 'react';
// FIX: Imported GroupMessage type from ../types as it is not exported from mockData.
import { currentUser } from '../mockData';
import { GroupMessage } from '../types';
import UserAvatar from './UserAvatar';

interface GroupMessageBubbleProps {
    message: GroupMessage;
}

const GroupMessageBubble: React.FC<GroupMessageBubbleProps> = ({ message }) => {
    const isOwnMessage = message.sender.id === currentUser.id;
    const isRP = !!message.character;
    
    const avatarSrc = isRP ? message.character?.imageUrl : message.sender.avatarUrl;
    const senderName = isRP ? message.character?.name : message.sender.name;

    return (
       <div className="flex items-start gap-3">
           <UserAvatar src={avatarSrc} size="10" />
           <div className="flex-grow">
                <div className="flex items-baseline gap-2">
                    <p className={`font-bold ${isOwnMessage ? 'text-cyan-400' : 'text-white'}`}>{senderName}</p>
                    <p className="text-xs text-gray-500">{message.timestamp}</p>
                </div>
                <p className="text-gray-200">{message.text}</p>
           </div>
       </div>
    );
};

export default GroupMessageBubble;