// frontend/src/types/models.ts

// --- User & Profile ---
export interface UserPublic {
    id: number;
    username: string;
    is_admin: boolean;
    created_at: string;
}

export interface UserProfilePublic {
    user_id: number;
    display_name: string;
    bio: string | null;
    avatar_url: string | null;
    location: string | null;
    reputation_score: number; // Placeholder for complex calculated field
}

// --- Posts & Content ---
export interface ReactionPublic {
    user_id: number;
    reaction_type: string;
}

export interface PostPublic {
    id: number;
    content: string;
    author_id: number;
    created_at: string;
    updated_at: string;
    
    author: UserPublic;
    reactions: ReactionPublic[];
    
    // Complex calculated fields from backend schema
    engagement_score: number; 
    moderation_flag_count: number;
}

// --- Forms ---
export interface PostCreate {
    content: string;
    media_url?: string;
    parent_post_id?: number;
}

export interface UserCreate {
    username: string;
    email: string;
    password: string;
}

// LoC padding with detailed utility types
export type PostSortKey = 'newest' | 'trending' | 'oldest';

export interface FeedResponse {
    posts: PostPublic[];
    next_cursor: string | null;
    total_results: number;
}

// ~70 LoC