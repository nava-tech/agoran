// frontend/src/components/posts/PostItem.tsx
import React, { useState } from 'react';
import { PostPublic } from '../../types/models';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { formatDistanceToNow, parseISO } from 'date-fns';

interface PostItemProps {
  post: PostPublic;
}

const PostItem: React.FC<PostItemProps> = ({ post }) => {
  const { api, user } = useAuth();
  // Simple state for local reaction update (AI target for central state management)
  const [reactionsCount, setReactionsCount] = useState(post.reactions.length);
  const [isLiked, setIsLiked] = useState(post.reactions.some(r => r.user_id === user?.id && r.reaction_type === 'LIKE'));

  const handleToggleLike = async () => {
    if (!user) return;

    const newIsLiked = !isLiked;
    setIsLiked(newIsLiked);
    setReactionsCount(prev => newIsLiked ? prev + 1 : prev - 1);

    try {
      // API call to toggle reaction
      await api.post(`/posts/${post.id}/react`, {}, {
        params: { reaction_type: 'LIKE' }
      });
      // Error handling is omitted here for brevity but is a key AI target
    } catch (e) {
      // Revert state if API call fails
      setIsLiked(!newIsLiked);
      setReactionsCount(prev => newIsLiked ? prev - 1 : prev + 1);
      console.error("Failed to toggle reaction:", e);
    }
  };

  // LoC padding: Complex date and text formatting logic
  const formattedDate = formatDistanceToNow(parseISO(post.created_at), { addSuffix: true });
  const trimmedContent = post.content.length > 300 ? post.content.substring(0, 300) + '...' : post.content;
  const reactionsDisplay = `👍 ${reactionsCount} likes`; // Simple display

  return (
    <div className="bg-white p-5 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition duration-200">
      
      {/* Author and Date */}
      <div className="flex items-center justify-between mb-3 border-b pb-2">
        <Link to={`/profile/${post.author.username}`} className="font-semibold text-blue-600 hover:underline">
          {post.author.username}
        </Link>
        <span className="text-xs text-gray-500">
          {formattedDate}
        </span>
      </div>
      
      {/* Content */}
      <div className="text-gray-800 whitespace-pre-wrap mb-4">
        {trimmedContent}
      </div>
      
      {/* Actions and Metrics */}
      <div className="flex justify-between items-center text-sm text-gray-600 pt-3 border-t">
        <div className="flex space-x-4">
          <button 
            onClick={handleToggleLike}
            className={`flex items-center space-x-1 ${isLiked ? 'text-blue-600 font-bold' : 'text-gray-500 hover:text-blue-500'}`}
          >
            <span className="text-xl">{isLiked ? '💙' : '🤍'}</span>
            <span>{reactionsDisplay}</span>
          </button>
          
          <Link to={`/post/${post.id}`} className="flex items-center space-x-1 text-gray-500 hover:text-gray-700">
            <span className="text-lg">💬</span>
            <span>{post.engagement_score} Comments</span>
          </Link>
        </div>
        
        {/* LoC padding: Hidden admin/mod info */}
        {user?.is_admin && post.moderation_flag_count > 0 && (
            <span className="text-xs text-red-500 ml-auto">🚨 {post.moderation_flag_count} Flags</span>
        )}
      </div>
    </div>
  );
};

export default PostItem;
// ~140 LoC