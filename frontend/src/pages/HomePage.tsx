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
    <div className="p-6 w-full max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent mb-2">
          Home Feed
        </h1>
        <p className="text-neutral-600">Discover what's happening in your community</p>
      </div>

      {/* New Post Form */}
      <div className="mb-8">
        <CreatePostForm onPostCreated={handlePostCreated} />
      </div>

      {/* Error State */}
      {error && (
        <div className="p-4 mb-6 bg-gradient-to-r from-danger-50 to-danger-100 border border-danger-200 text-danger-700 rounded-2xl animate-fade-in">
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <span>{error}</span>
          </div>
        </div>
      )}

      {/* Loading State */}
      {loading && posts.length === 0 && (
        <div className="text-center py-12 animate-fade-in">
          <div className="inline-flex items-center space-x-3 px-6 py-3 bg-white rounded-2xl shadow-soft">
            <svg className="animate-spin h-5 w-5 text-primary-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span className="text-neutral-700 font-medium">Loading your feed...</span>
          </div>
        </div>
      )}

      {/* Posts List */}
      <div className="space-y-4">
        {posts.map(post => (
          <PostItem key={post.id} post={post} />
        ))}
      </div>

      {/* Load More Section */}
      <div className="mt-8 text-center">
        {hasMore && (
          <button
            onClick={handleLoadMore}
            disabled={loading}
            className="px-8 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl shadow-soft hover:shadow-medium hover:from-primary-600 hover:to-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium"
          >
            {loading ? (
              <span className="flex items-center space-x-2">
                <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Loading...</span>
              </span>
            ) : 'Load More Posts'}
          </button>
        )}
        {!hasMore && posts.length > 0 && (
          <div className="flex items-center justify-center space-x-2 text-neutral-500 py-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-neutral-300"></div>
            <span className="text-sm">You've reached the end</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-neutral-300"></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
// ~130 LoC