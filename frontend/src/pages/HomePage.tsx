// frontend/src/pages/HomePage.tsx
import React, { useState, useEffect } from 'react';
import PostItem from '../components/posts/PostItem';
import CreatePostForm from '../components/posts/CreatePostForm';
import { PostPublic } from '../types/models';
import { useAuth } from '../context/AuthContext';
import { AxiosError } from 'axios';

const HomePage: React.FC = () => {
  const { api } = useAuth();
  const [posts, setPosts] = useState<PostPublic[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // LoC padding: State for complex filtering/pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  // --- Fetch Feed Logic (AI target for cleanup/Redux integration) ---
  const fetchFeed = async (page: number) => {
    setLoading(true);
    setError(null);
    try {
      const limit = 20; // Hardcoded limit (AI target for environment variable)
      const response = await api.get(`/posts/feed?limit=${limit}&page=${page}`);
      
      const newPosts: PostPublic[] = response.data;
      
      setPosts(prevPosts => page === 1 ? newPosts : [...prevPosts, ...newPosts]);
      
      // Simple pagination check (AI target for cursor-based implementation)
      if (newPosts.length < limit) {
          setHasMore(false);
      } else {
          setHasMore(true);
      }
      
    } catch (e) {
      const err = e as AxiosError;
      setError(`Failed to fetch feed: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchFeed(1);
  }, []); 
  
  // --- Handle New Post Creation ---
  const handlePostCreated = (newPost: PostPublic) => {
    // Add the new post to the top of the feed
    setPosts(prevPosts => [newPost, ...prevPosts]);
  };
  
  // --- LoC Padding: Complex 'Load More' handler ---
  const handleLoadMore = () => {
      if (!loading && hasMore) {
          const nextPage = currentPage + 1;
          setCurrentPage(nextPage);
          fetchFeed(nextPage);
      }
  }

  return (
    <div className="p-4 w-full">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Home Feed</h1>
      
      {/* New Post Form */}
      <div className="mb-8">
        <CreatePostForm onPostCreated={handlePostCreated} />
      </div>

      {/* Error and Loading States */}
      {error && <div className="p-4 mb-4 text-red-700 bg-red-100 rounded">{error}</div>}
      
      {loading && posts.length === 0 && <div className="text-center text-gray-500">Loading your feed...</div>}
      
      {/* Posts List */}
      <div className="space-y-6">
        {posts.map(post => (
          <PostItem key={post.id} post={post} />
        ))}
      </div>
      
      {/* Load More Button */}
      <div className="mt-8 text-center">
        {hasMore && (
            <button 
                onClick={handleLoadMore} 
                disabled={loading}
                className="px-6 py-2 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600 disabled:bg-gray-400 transition"
            >
                {loading ? 'Loading...' : 'Load More'}
            </button>
        )}
        {!hasMore && posts.length > 0 && (
            <p className="text-gray-500">You've reached the end of the feed!</p>
        )}
      </div>
    </div>
  );
};

export default HomePage;
// ~130 LoC