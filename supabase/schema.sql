-- Create profiles table
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username TEXT UNIQUE NOT NULL,
    display_name TEXT,
    tagline TEXT,
    bio TEXT,
    avatar_url TEXT,
    social_links JSONB DEFAULT '{}'::jsonb,
    theme TEXT DEFAULT 'default',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create books table
CREATE TABLE IF NOT EXISTS public.books (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    author TEXT NOT NULL,
    cover_url TEXT,
    recommendation TEXT NOT NULL,
    affiliate_url TEXT,
    collection TEXT NOT NULL,
    is_visible BOOLEAN DEFAULT true NOT NULL,
    sort_order INTEGER DEFAULT 0 NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_profiles_username ON public.profiles(username);
CREATE INDEX IF NOT EXISTS idx_books_profile_id ON public.books(profile_id);
CREATE INDEX IF NOT EXISTS idx_books_collection ON public.books(collection);

-- Automatically update updated_at timestamp trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_profiles_updated_at
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_books_updated_at
    BEFORE UPDATE ON public.books
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Seed data for Bert Kreischer
INSERT INTO public.profiles (username, display_name, tagline, bio, avatar_url, social_links)
VALUES (
    'bert',
    'Bert Kreischer',
    'Comedian. Reader. Collector.',
    'I tell jokes, drink beer, and read books. Here are the recommendations that shaped my perspective, sparked my creativity, and kept me going on the road.',
    '',
    '{"twitter": "https://twitter.com/bertkreischer", "instagram": "https://instagram.com/bertkreischer", "youtube": "https://youtube.com", "github": "https://github.com"}'::jsonb
) ON CONFLICT (username) DO NOTHING;

-- Seed books for Bert Kreischer (only run if the profile insert succeeded)
-- Wait, let's write a simple statement to fetch Bert's profile ID dynamically:
DO $$
DECLARE
    bert_id UUID;
BEGIN
    SELECT id INTO bert_id FROM public.profiles WHERE username = 'bert';
    
    IF bert_id IS NOT NULL THEN
        -- Rick Rubin
        INSERT INTO public.books (profile_id, title, author, recommendation, collection, affiliate_url, is_visible, sort_order)
        VALUES (
            bert_id,
            'The Creative Act',
            'Rick Rubin',
            'An inspiring framework for anyone who wants to create. Rick''s perspective on creativity is simple yet profound. It completely changed the way I think about making art.',
            'Favorites',
            'https://amazon.com',
            true,
            0
        ) ON CONFLICT DO NOTHING;

        -- David Goggins
        INSERT INTO public.books (profile_id, title, author, recommendation, collection, affiliate_url, is_visible, sort_order)
        VALUES (
            bert_id,
            'Can''t Hurt Me',
            'David Goggins',
            'This book changed the way I look at physical and mental boundaries. Pure inspiration. Whenever I''m tired on tour, I think about Goggins.',
            'Currently Reading',
            'https://amazon.com',
            true,
            1
        ) ON CONFLICT DO NOTHING;

        -- Steven Pressfield
        INSERT INTO public.books (profile_id, title, author, recommendation, collection, affiliate_url, is_visible, sort_order)
        VALUES (
            bert_id,
            'The War of Art',
            'Steven Pressfield',
            'The ultimate guide to overcoming resistance. A must-read for any creator, writer, or comedian trying to beat procrastination and do the work.',
            'Favorites',
            'https://amazon.com',
            true,
            2
        ) ON CONFLICT DO NOTHING;

        -- James Clear
        INSERT INTO public.books (profile_id, title, author, recommendation, collection, affiliate_url, is_visible, sort_order)
        VALUES (
            bert_id,
            'Atomic Habits',
            'James Clear',
            'Small changes, remarkable results. This is the manual for building a better life step-by-step. Easy to read and extremely practical.',
            'Business',
            'https://amazon.com',
            true,
            3
        ) ON CONFLICT DO NOTHING;

        -- Morgan Housel
        INSERT INTO public.books (profile_id, title, author, recommendation, collection, affiliate_url, is_visible, sort_order)
        VALUES (
            bert_id,
            'The Psychology of Money',
            'Morgan Housel',
            'Doing well with money isn''t necessarily about what you know. It''s about how you behave. Essential reading for understanding your relation to wealth.',
            'Business',
            'https://amazon.com',
            true,
            4
        ) ON CONFLICT DO NOTHING;

        -- Phil Knight
        INSERT INTO public.books (profile_id, title, author, recommendation, collection, affiliate_url, is_visible, sort_order)
        VALUES (
            bert_id,
            'Shoe Dog',
            'Phil Knight',
            'The fascinating story behind Nike. Phil''s journey is raw, honest, and incredibly motivating. I read this whole book in two sittings on a flight.',
            'Business',
            'https://amazon.com',
            true,
            5
        ) ON CONFLICT DO NOTHING;

        -- Alex Hormozi
        INSERT INTO public.books (profile_id, title, author, recommendation, collection, affiliate_url, is_visible, sort_order)
        VALUES (
            bert_id,
            '$100M Offers',
            'Alex Hormozi',
            'How to make offers so good people feel stupid saying no. The most practical guide to business value propositions I have ever read.',
            'Business',
            'https://amazon.com',
            true,
            6
        ) ON CONFLICT DO NOTHING;

        -- Cal Newport
        INSERT INTO public.books (profile_id, title, author, recommendation, collection, affiliate_url, is_visible, sort_order)
        VALUES (
            bert_id,
            'Deep Work',
            'Cal Newport',
            'How to focus in a distracted world. This is the secret weapon for deep, creative output and avoiding the constant noise of social media.',
            'Favorites',
            'https://amazon.com',
            true,
            7
        ) ON CONFLICT DO NOTHING;
    END IF;
END $$;
