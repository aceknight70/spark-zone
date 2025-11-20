import React from 'react';
import UserAvatar from './UserAvatar';
import { Post, User } from '../types';

// --- Reusable Icon Components ---
const SparkIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM18 13.5a3.375 3.375 0 00-3.375 3.375V18a3.375 3.375 0 003.375 3.375h.001c1.863 0 3.375-1.512 3.375-3.375V16.875a3.375 3.375 0 00-3.375-3.375h-.001z" /></svg>;
const SparkIconFilled = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path fillRule="evenodd" d="M9 4.5a.75.75 0 01.721.544l.813 2.846a3.75 3.75 0 002.84 2.84l2.846.813a.75.75 0 010 1.442l-2.846.813a3.75 3.75 0 00-2.84 2.84l-.813 2.846a.75.75 0 01-1.442 0l-.813-2.846a3.75 3.75 0 00-2.84-2.84l-2.846-.813a.75.75 0 010-1.442l2.846-.813a3.75 3.75 0 002.84-2.84l.813-2.846A.75.75 0 019 4.5zM18 9.75a.75.75 0 01.721.544l.63 2.199a2.25 2.25 0 001.705 1.705l2.199.63a.75.75 0 010 1.442l-2.199.63a2.25 2.25 0 00-1.705 1.705l-.63 2.199a.75.75 0 01-1.442 0l-.63-2.199a2.25 2.25 0 00-1.705-1.705l-2.199-.63a.75.75 0 010-1.442l2.199-.63a2.25 2.25 0 001.705-1.705l.63-2.199A.75.75 0 0118 9.75z" clipRule="evenodd" /></svg>;
const CommentIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.068.158 2.148.279 3.238.364.466.037.893.281 1.153.671L12 21l2.652-3.978c.26-.39.687-.634 1.153-.67 1.09-.086 2.17-.206 3.238-.365 1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" /></svg>;
const ShareIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.195.025.39.05.588.08a2.25 2.25 0 014.206 0 .64.64 0 00.588-.08m-5.382 0a2.25 2.25 0 00-4.206 0 .64.64 0 01-.588.08m5.382 0a2.25 2.25 0 014.206 0 .64.64 0 00.588-.08m-5.382 0c.195.025.39.05.588.08a2.25 2.25 0 014.206 0m0 0a2.25 2.25 0 100-2.186m0 2.186c-.195-.025-.39-.05-.588-.08a2.25 2.25 0 00-4.206 0 .64.64 0 01-.588.08" /></svg>;
const MessageIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M10 2c-4.418 0-8 3.134-8 7 0 2.444 1.206 4.634 3.09 5.982.257.185.334.502.213.766l-1.06 1.768a.75.75 0 001.28.766l1.23-2.05a.75.75 0 01.62-.358 10.42 10.42 0 002.83 0 .75.75 0 01.62.358l1.23 2.05a.75.75 0 001.28-.766l-1.06-1.768a.75.75 0 01.213-.766A7.96 7.96 0 0018 9c0-3.866-3.582-7-8-7z" clipRule="evenodd" /></svg>;


interface PostCardProps {
    post: Post;
    currentUser: User;
    onSpark: (postId: number) => void;
    onComment: (postId: number) => void;
    onStartConversation: (userId: number) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, currentUser, onSpark, onComment, onStartConversation }) => {
    const author = post.character || post.author;
    const authorName = post.character ? post.character.name : post.author.name;
    const authorAvatar = post.character ? post.character.imageUrl : post.author.avatarUrl;
    const isOC = !!post.character;

    const isSparked = post.sparkedBy.includes(currentUser.id);
    const isOwnPost = post.author.id === currentUser.id;

    const handleShare = async () => {
        const shareData = {
            title: 'Spark Zone Post',
            text: `Check out this post by ${authorName} on Spark Zone:\n\n"${post.content}"`,
            url: window.location.href, // Or a specific URL to the post if routing was implemented
        };
        try {
            if (navigator.share) {
                await navigator.share(shareData);
            } else {
                // Fallback for browsers that don't support Web Share API
                await navigator.clipboard.writeText(`${shareData.text}\n\n${shareData.url}`);
                alert('Post content copied to clipboard!');
            }
        } catch (error) {
            console.error('Error sharing:', error);
            // alert('Could not share post.');
        }
    };

    return (
        <div className="bg-gray-900/50 border border-violet-500/30 rounded-lg mb-4 overflow-hidden">
            <div className="p-4">
                <div className="flex items-start gap-3">
                    <UserAvatar size="12" src={authorAvatar} />
                    <div className="flex-grow">
                        <p className="font-bold text-white">{authorName}</p>
                        {isOC && <p className="text-xs text-cyan-400">as {post.author.name}</p>}
                        <p className="text-xs text-gray-500">{post.timestamp}</p>
                    </div>
                     {!isOwnPost && (
                        <button onClick={() => onStartConversation(post.author.id)} className="p-2 rounded-full text-gray-400 hover:bg-violet-500/20 hover:text-cyan-400 transition-colors" aria-label={`Message ${post.author.name}`}>
                            <MessageIcon />
                        </button>
                    )}
                </div>
                <p className="mt-4 text-gray-300 whitespace-pre-wrap">
                    {post.content}
                </p>
            </div>
            <div className="flex justify-around p-2 border-t border-violet-500/20 text-gray-400">
                <button 
                    onClick={() => onSpark(post.id)}
                    className={`flex items-center gap-2 px-3 py-2 hover:bg-violet-500/20 rounded-md transition-colors ${isSparked ? 'text-yellow-400' : 'hover:text-yellow-300'}`}
                >
                    {isSparked ? <SparkIconFilled /> : <SparkIcon />} 
                    {post.sparks}
                </button>
                <button 
                    onClick={() => onComment(post.id)}
                    className="flex items-center gap-2 px-3 py-2 hover:bg-violet-500/20 rounded-md transition-colors hover:text-white"
                >
                    <CommentIcon /> 
                    {post.comments}
                </button>
                <button 
                    onClick={handleShare}
                    className="flex items-center gap-2 px-3 py-2 hover:bg-violet-500/20 rounded-md transition-colors hover:text-white"
                >
                    <ShareIcon /> Share
                </button>
            </div>
        </div>
    );
};

export default PostCard;
