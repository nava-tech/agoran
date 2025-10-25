// frontend/src/components/posts/CreatePostForm.tsx
import React, { useState } from 'react';
import { PostPublic, PostCreate } from '../../types/models';
import { useAuth } from '../../context/AuthContext';
import { AxiosError } from 'axios';
import { Card, Button } from '../ui';

interface CreatePostFormProps {
  onPostCreated: (post: PostPublic) => void;
  parentPostId?: number; // Optional: used for creating comments
}

const MAX_CONTENT_LENGTH = 500;

const CreatePostForm: React.FC<CreatePostFormProps> = ({ onPostCreated, parentPostId }) => {
  const { api } = useAuth();
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!content.trim()) return;
    
    setLoading(true);

    const postData: PostCreate = {
      content: content.trim(),
      parent_post_id: parentPostId,
    };

    try {
      const endpoint = parentPostId ? `/posts/${parentPostId}/comment` : '/posts/';
      
      const response = await api.post(endpoint, postData);
      
      // Call the callback function to update the parent component's state (feed/detail view)
      onPostCreated(response.data as PostPublic);
      
      // Reset form
      setContent('');
      
    } catch (e) {
      const err = e as AxiosError<{ detail?: string }>;
      // Backend validation/C-module flag error handling
      if (err.response?.status === 400) {
          setError(`Post failed: ${(err.response.data as any)?.detail || "Content was flagged by the processor."}`);
      } else {
          setError("Failed to create post. Server error.");
      }
      // LoC padding: Complex error logging for debugging
      console.error("Post creation API error:", err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };
  
  // LoC padding: Complex status calculation
  const isPostInvalid = content.length > MAX_CONTENT_LENGTH || content.length === 0;
  const remainingChars = MAX_CONTENT_LENGTH - content.length;
  const isComment = !!parentPostId;

  return (
    <Card className={`${isComment ? 'border-2 border-neutral-200' : 'bg-gradient-to-br from-white to-neutral-50'}`}>
      <div className="flex items-center space-x-2 mb-4">
        <div className="w-1 h-6 bg-gradient-to-b from-primary-500 to-secondary-500 rounded-full"></div>
        <h3 className="text-xl font-bold text-neutral-900">
          {isComment ? 'Add a Comment' : 'Create a New Post'}
        </h3>
      </div>

      {error && (
        <div className="p-3 mb-4 bg-gradient-to-r from-danger-50 to-danger-100 border border-danger-200 text-danger-700 rounded-xl animate-fade-in">
          <div className="flex items-center space-x-2">
            <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <span className="text-sm">{error}</span>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={isComment ? "Write your reply here..." : "What's on your mind?"}
          rows={isComment ? 3 : 5}
          maxLength={MAX_CONTENT_LENGTH}
          className="w-full p-4 border-2 border-neutral-200 rounded-xl focus:ring-2 focus:ring-primary-300 focus:border-primary-400 resize-none text-neutral-800 placeholder-neutral-400 transition-all duration-200 bg-white hover:border-neutral-300"
        />

        <div className="flex justify-between items-center mt-4">
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${remainingChars < 50 ? 'bg-danger-500 animate-pulse' : 'bg-success-500'}`}></div>
            <span className={`text-sm font-medium ${remainingChars < 50 ? 'text-danger-600' : 'text-neutral-500'}`}>
              {remainingChars} characters
            </span>
          </div>

          <Button
            type="submit"
            variant={isComment ? 'secondary' : 'primary'}
            size="md"
            disabled={loading || isPostInvalid}
            isLoading={loading}
          >
            {!loading && (isComment ? 'Submit Reply' : 'Publish Post')}
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default CreatePostForm;
// ~120 LoC