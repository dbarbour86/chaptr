import { supabase, isSupabaseConfigured } from "./supabase";
import { CreatorProfile, Book } from "@/context/ChaptrContext";

export interface DBProfile {
  id: string;
  username: string;
  display_name: string | null;
  tagline: string | null;
  bio: string | null;
  avatar_url: string | null;
  social_links: any;
  theme: string | null;
  created_at: string;
  updated_at: string;
}

export interface DBBook {
  id: string;
  profile_id: string;
  title: string;
  author: string;
  cover_url: string | null;
  recommendation: string;
  affiliate_url: string | null;
  collection: string;
  is_visible: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export function mapProfileFromDB(dbProfile: DBProfile): CreatorProfile & { id: string } {
  return {
    id: dbProfile.id,
    username: dbProfile.username,
    name: dbProfile.display_name || "",
    bio: dbProfile.tagline || "",
    description: dbProfile.bio || "",
    avatarUrl: dbProfile.avatar_url || "",
    socials: {
      twitter: dbProfile.social_links?.twitter || "",
      instagram: dbProfile.social_links?.instagram || "",
      linkedin: dbProfile.social_links?.linkedin || "",
      youtube: dbProfile.social_links?.youtube || "",
      github: dbProfile.social_links?.github || "",
    },
  };
}

export function mapBookFromDB(dbBook: DBBook): Book {
  return {
    id: dbBook.id,
    title: dbBook.title,
    author: dbBook.author,
    recommendation: dbBook.recommendation,
    collection: dbBook.collection,
    affiliateLink: dbBook.affiliate_url || "",
    display: dbBook.is_visible,
    coverUrl: dbBook.cover_url || undefined,
  };
}

export async function getProfileByUsername(username: string): Promise<(CreatorProfile & { id: string }) | null> {
  if (!isSupabaseConfigured || !supabase) return null;

  try {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("username", username.toLowerCase().trim())
      .maybeSingle();

    if (error) {
      console.error("Error fetching profile by username:", error);
      return null;
    }

    if (!data) return null;
    return mapProfileFromDB(data as DBProfile);
  } catch (err) {
    console.error("Unexpected error fetching profile:", err);
    return null;
  }
}

export async function getBooksByProfile(profileId: string): Promise<Book[]> {
  if (!isSupabaseConfigured || !supabase) return [];

  try {
    const { data, error } = await supabase
      .from("books")
      .select("*")
      .eq("profile_id", profileId)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching books by profile:", error);
      return [];
    }

    return (data as DBBook[]).map(mapBookFromDB);
  } catch (err) {
    console.error("Unexpected error fetching books:", err);
    return [];
  }
}

export async function createBookInDB(book: Omit<Book, "id"> & { profileId: string }): Promise<Book | null> {
  if (!isSupabaseConfigured || !supabase) return null;

  try {
    const dbBookInsert = {
      profile_id: book.profileId,
      title: book.title,
      author: book.author,
      recommendation: book.recommendation,
      collection: book.collection,
      affiliate_url: book.affiliateLink,
      is_visible: book.display,
      cover_url: book.coverUrl || null,
    };

    const { data, error } = await supabase
      .from("books")
      .insert([dbBookInsert])
      .select("*")
      .single();

    if (error) {
      console.error("Error creating book in DB:", error);
      return null;
    }

    return mapBookFromDB(data as DBBook);
  } catch (err) {
    console.error("Unexpected error creating book:", err);
    return null;
  }
}

export async function updateBookInDB(bookId: string, data: Partial<Book>): Promise<boolean> {
  if (!isSupabaseConfigured || !supabase) return false;

  try {
    const dbUpdate: any = {};
    if (data.title !== undefined) dbUpdate.title = data.title;
    if (data.author !== undefined) dbUpdate.author = data.author;
    if (data.recommendation !== undefined) dbUpdate.recommendation = data.recommendation;
    if (data.collection !== undefined) dbUpdate.collection = data.collection;
    if (data.affiliateLink !== undefined) dbUpdate.affiliate_url = data.affiliateLink;
    if (data.display !== undefined) dbUpdate.is_visible = data.display;
    if (data.coverUrl !== undefined) dbUpdate.cover_url = data.coverUrl;

    const { error } = await supabase
      .from("books")
      .update(dbUpdate)
      .eq("id", bookId);

    if (error) {
      console.error("Error updating book in DB:", error);
      return false;
    }

    return true;
  } catch (err) {
    console.error("Unexpected error updating book:", err);
    return false;
  }
}

export async function deleteBookFromDB(bookId: string): Promise<boolean> {
  if (!isSupabaseConfigured || !supabase) return false;

  try {
    const { error } = await supabase
      .from("books")
      .delete()
      .eq("id", bookId);

    if (error) {
      console.error("Error deleting book in DB:", error);
      return false;
    }

    return true;
  } catch (err) {
    console.error("Unexpected error deleting book:", err);
    return false;
  }
}

export async function updateProfileInDB(profileId: string, profile: Partial<CreatorProfile>): Promise<boolean> {
  if (!isSupabaseConfigured || !supabase) return false;

  try {
    const dbUpdate: any = {};
    if (profile.username !== undefined) dbUpdate.username = profile.username.toLowerCase().trim();
    if (profile.name !== undefined) dbUpdate.display_name = profile.name;
    if (profile.bio !== undefined) dbUpdate.tagline = profile.bio;
    if (profile.description !== undefined) dbUpdate.bio = profile.description;
    if (profile.avatarUrl !== undefined) dbUpdate.avatar_url = profile.avatarUrl;
    if (profile.socials !== undefined) {
      dbUpdate.social_links = {
        twitter: profile.socials.twitter || "",
        instagram: profile.socials.instagram || "",
        linkedin: profile.socials.linkedin || "",
        youtube: profile.socials.youtube || "",
        github: profile.socials.github || "",
      };
    }

    const { error } = await supabase
      .from("profiles")
      .update(dbUpdate)
      .eq("id", profileId);

    if (error) {
      console.error("Error updating profile in DB:", error);
      return false;
    }

    return true;
  } catch (err) {
    console.error("Unexpected error updating profile:", err);
    return false;
  }
}
