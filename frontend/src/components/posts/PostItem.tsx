// frontend/src/components/posts/PostItem.tsx
import React, { useState } from 'react';
import { PostPublic } from '../../types/models';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { formatDistanceToNow, parseISO } from 'date-fns';
import { Card, Avatar, Badge } from '../ui';

interface PostItemProps {
  post: PostPublic;
}

const PostItem: React.FC<PostItemProps> = ({ post }) => {
  const { api, user } = useAuth();
  const [reactionsCount, setReactionsCount] = useState(post.reactions.length);
  const [isLiked, setIsLiked] = useState(post.reactions.some(r => r.user_id === user?.id && r.reaction_type === 'LIKE'));
  const [isAnimating, setIsAnimating] = useState(false);

  const handleToggleLike = async () => {
    if (!user) return;

    const newIsLiked = !isLiked;
    setIsLiked(newIsLiked);
    setReactionsCount(prev => newIsLiked ? prev + 1 : prev - 1);
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 300);

    try {
      await api.post(`/posts/${post.id}/react`, {}, {
        params: { reaction_type: 'LIKE' }
      });
    } catch (e) {
      setIsLiked(!newIsLiked);
      setReactionsCount(prev => newIsLiked ? prev - 1 : prev + 1);
      console.error("Failed to toggle reaction:", e);
    }
  };

  const formattedDate = formatDistanceToNow(parseISO(post.created_at), { addSuffix: true });
  const trimmedContent = post.content.length > 300 ? post.content.substring(0, 300) + '...' : post.content;

  return (
    <Card hover className="animate-fade-in group">
      {/* Header with Avatar */}
      <div className="flex items-center justify-between mb-4">
        <Link
          to={`/profile/${post.author.username}`}
          className="flex items-center space-x-3 group/author hover:opacity-80 transition-opacity"
        >
          <Avatar username={post.author.username} size="md" />
          <div className="flex flex-col">
            <span className="font-semibold text-neutral-900 group-hover/author:text-primary-600 transition-colors">
              {post.author.username}
            </span>
            <span className="text-xs text-neutral-500">
              {formattedDate}
            </span>
          </div>
        </Link>

        {user?.is_admin && post.moderation_flag_count > 0 && (
          <Badge variant="danger" size="sm">
            🚨 {post.moderation_flag_count} Flags
          </Badge>
        )}
      </div>

      {/* Content */}
      <Link to={`/post/${post.id}`}>
        <div className="text-neutral-700 leading-relaxed mb-5 whitespace-pre-wrap group-hover:text-neutral-900 transition-colors">
          {trimmedContent}
        </div>
      </Link>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-neutral-200 to-transparent mb-4" />

      {/* Actions and Metrics */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-6">
          {/* Like Button */}
          <button
            onClick={handleToggleLike}
            className={`
              group/like flex items-center space-x-2 px-3 py-1.5 rounded-xl transition-all duration-200
              ${isLiked
                ? 'bg-gradient-to-r from-primary-50 to-primary-100 text-primary-600'
                : 'text-neutral-600 hover:bg-neutral-100'
              }
            `}
          >
            <svg
              className={`w-5 h-5 transition-all duration-200 ${isAnimating ? 'animate-bounce-soft scale-125' : ''} ${isLiked ? 'fill-current' : 'fill-none stroke-current'}`}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              strokeWidth="2"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            <span className="font-medium text-sm">
              {reactionsCount}
            </span>
          </button>

          {/* Comment Button */}
          <Link
            to={`/post/${post.id}`}
            className="group/comment flex items-center space-x-2 px-3 py-1.5 rounded-xl text-neutral-600 hover:bg-neutral-100 transition-all duration-200"
          >
            <svg
              className="w-5 h-5 group-hover/comment:scale-110 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <span className="font-medium text-sm">
              {post.engagement_score}
            </span>
          </Link>

          {/* Share Button */}
          <button
            className="group/share flex items-center space-x-2 px-3 py-1.5 rounded-xl text-neutral-600 hover:bg-neutral-100 transition-all duration-200"
            onClick={() => {
              navigator.clipboard.writeText(`${window.location.origin}/post/${post.id}`);
            }}
          >
            <svg
              className="w-5 h-5 group-hover/share:scale-110 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
          </button>
        </div>
      </div>
    </Card>
  );
};

export default PostItem;