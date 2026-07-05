"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { isSupabaseConfigured } from "@/lib/supabase";
import {
  getProfileByUsername,
  getBooksByProfile,
  createBookInDB,
  deleteBookFromDB,
  updateProfileInDB,
} from "@/lib/db";

export interface Book {
  id: string;
  title: string;
  author: string;
  recommendation: string;
  collection: string;
  affiliateLink: string;
  display: boolean;
  coverUrl?: string;
}

export interface CreatorProfile {
  username: string;
  name: string;
  bio: string;
  description: string;
  avatarUrl: string;
  socials: {
    twitter?: string;
    instagram?: string;
    linkedin?: string;
    youtube?: string;
    github?: string;
  };
}

interface ChaptrContextType {
  profile: CreatorProfile;
  books: Book[];
  addBook: (book: Omit<Book, "id">) => void;
  updateProfile: (updatedProfile: Partial<CreatorProfile>) => void;
  deleteBook: (id: string) => void;
  resetToDefault: () => void;
  profileId: string;
}

const DEFAULT_PROFILE: CreatorProfile = {
  username: "bert",
  name: "Bert Kreischer",
  bio: "Comedian. Reader. Collector.",
  description: "I tell jokes, drink beer, and read books. Here are the recommendations that shaped my perspective, sparked my creativity, and kept me going on the road.",
  avatarUrl: "",
  socials: {
    twitter: "https://twitter.com/bertkreischer",
    instagram: "https://instagram.com/bertkreischer",
    youtube: "https://youtube.com",
    github: "https://github.com",
  },
};

const DEFAULT_BOOKS: Book[] = [
  {
    id: "1",
    title: "The Creative Act",
    author: "Rick Rubin",
    recommendation: "An inspiring framework for anyone who wants to create. Rick's perspective on creativity is simple yet profound. It completely changed the way I think about making art.",
    collection: "Favorites",
    affiliateLink: "https://amazon.com",
    display: true,
  },
  {
    id: "2",
    title: "Can't Hurt Me",
    author: "David Goggins",
    recommendation: "This book changed the way I look at physical and mental boundaries. Pure inspiration. Whenever I'm tired on tour, I think about Goggins.",
    collection: "Currently Reading",
    affiliateLink: "https://amazon.com",
    display: true,
  },
  {
    id: "3",
    title: "The War of Art",
    author: "Steven Pressfield",
    recommendation: "The ultimate guide to overcoming resistance. A must-read for any creator, writer, or comedian trying to beat procrastination and do the work.",
    collection: "Favorites",
    affiliateLink: "https://amazon.com",
    display: true,
  },
  {
    id: "4",
    title: "Atomic Habits",
    author: "James Clear",
    recommendation: "Small changes, remarkable results. This is the manual for building a better life step-by-step. Easy to read and extremely practical.",
    collection: "Business",
    affiliateLink: "https://amazon.com",
    display: true,
  },
  {
    id: "5",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    recommendation: "Doing well with money isn't necessarily about what you know. It's about how you behave. Essential reading for understanding your relation to wealth.",
    collection: "Business",
    affiliateLink: "https://amazon.com",
    display: true,
  },
  {
    id: "6",
    title: "Shoe Dog",
    author: "Phil Knight",
    recommendation: "The fascinating story behind Nike. Phil's journey is raw, honest, and incredibly motivating. I read this whole book in two sittings on a flight.",
    collection: "Business",
    affiliateLink: "https://amazon.com",
    display: true,
  },
  {
    id: "7",
    title: "$100M Offers",
    author: "Alex Hormozi",
    recommendation: "How to make offers so good people feel stupid saying no. The most practical guide to business value propositions I have ever read.",
    collection: "Business",
    affiliateLink: "https://amazon.com",
    display: true,
  },
  {
    id: "8",
    title: "Deep Work",
    author: "Cal Newport",
    recommendation: "How to focus in a distracted world. This is the secret weapon for deep, creative output and avoiding the constant noise of social media.",
    collection: "Favorites",
    affiliateLink: "https://amazon.com",
    display: true,
  },
];

const ChaptrContext = createContext<ChaptrContextType | undefined>(undefined);

export function ChaptrProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<CreatorProfile>(DEFAULT_PROFILE);
  const [books, setBooks] = useState<Book[]>(DEFAULT_BOOKS);
  const [profileId, setProfileId] = useState<string>("");
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage or Supabase on mount
  useEffect(() => {
    async function loadData() {
      if (isSupabaseConfigured) {
        try {
          const dbProfile = await getProfileByUsername("bert");
          if (dbProfile) {
            setProfileId(dbProfile.id);
            const { id, ...cleanProfile } = dbProfile;
            setProfile(cleanProfile);

            const dbBooks = await getBooksByProfile(dbProfile.id);
            setBooks(dbBooks);
            setIsLoaded(true);
            return;
          }
        } catch (e) {
          console.error("Supabase load failed, falling back to local storage", e);
        }
      }

      // Fallback: Local storage loading
      try {
        const storedProfile = localStorage.getItem("chaptr_profile");
        const storedBooks = localStorage.getItem("chaptr_books");
        if (storedProfile) setProfile(JSON.parse(storedProfile));
        if (storedBooks) setBooks(JSON.parse(storedBooks));
      } catch (e) {
        console.error("Failed to load local data", e);
      }
      setIsLoaded(true);
    }

    loadData();
  }, []);

  // Save to localStorage whenever state changes (only when Supabase is disabled)
  useEffect(() => {
    if (!isLoaded || isSupabaseConfigured) return;
    try {
      localStorage.setItem("chaptr_profile", JSON.stringify(profile));
      localStorage.setItem("chaptr_books", JSON.stringify(books));
    } catch (e) {
      console.error("Failed to save local data", e);
    }
  }, [profile, books, isLoaded]);

  const addBook = async (newBook: Omit<Book, "id">) => {
    if (isSupabaseConfigured && profileId) {
      const dbBook = await createBookInDB({
        ...newBook,
        profileId,
      });
      if (dbBook) {
        setBooks((prev) => [dbBook, ...prev]);
      }
    } else {
      const bookWithId: Book = {
        ...newBook,
        id: Date.now().toString(),
      };
      setBooks((prev) => [bookWithId, ...prev]);
    }
  };

  const updateProfile = async (updatedProfile: Partial<CreatorProfile>) => {
    if (isSupabaseConfigured && profileId) {
      const success = await updateProfileInDB(profileId, updatedProfile);
      if (success) {
        setProfile((prev) => ({
          ...prev,
          ...updatedProfile,
        }));
      }
    } else {
      setProfile((prev) => ({
        ...prev,
        ...updatedProfile,
      }));
    }
  };

  const deleteBook = async (id: string) => {
    if (isSupabaseConfigured) {
      const success = await deleteBookFromDB(id);
      if (success) {
        setBooks((prev) => prev.filter((book) => book.id !== id));
      }
    } else {
      setBooks((prev) => prev.filter((book) => book.id !== id));
    }
  };

  const resetToDefault = () => {
    setProfile(DEFAULT_PROFILE);
    setBooks(DEFAULT_BOOKS);
  };

  return (
    <ChaptrContext.Provider
      value={{
        profile,
        books,
        addBook,
        updateProfile,
        deleteBook,
        resetToDefault,
        profileId,
      }}
    >
      {children}
    </ChaptrContext.Provider>
  );
}

export function useChaptr() {
  const context = useContext(ChaptrContext);
  if (!context) {
    throw new Error("useChaptr must be used within a ChaptrProvider");
  }
  return context;
}
