"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import CreatorProfile from "@/components/CreatorProfile";
import BookCard from "@/components/BookCard";
import ThemeToggle from "@/components/ThemeToggle";
import { useChaptr, CreatorProfile as ContextCreatorProfile, Book } from "@/context/ChaptrContext";
import SectionHeader from "@/components/ui/SectionHeader";
import EmptyState from "@/components/ui/EmptyState";
import Icon from "@/components/ui/Icon";
import Button from "@/components/Button";
import Skeleton from "@/components/ui/Skeleton";
import Divider from "@/components/ui/Divider";
import { isSupabaseConfigured } from "@/lib/supabase";
import { getProfileByUsername, getBooksByProfile } from "@/lib/db";

export default function CreatorPage() {
  const params = useParams();
  const usernameParam = (params.username as string) || "";
  const { profile: contextProfile, books: contextBooks } = useChaptr();

  const [profile, setProfile] = useState<ContextCreatorProfile | null>(null);
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    async function loadPublicData() {
      if (!usernameParam) {
        setNotFound(true);
        setLoading(false);
        return;
      }

      if (isSupabaseConfigured) {
        try {
          const dbProfile = await getProfileByUsername(usernameParam);
          if (dbProfile) {
            const { id, ...cleanProfile } = dbProfile;
            setProfile(cleanProfile);

            const dbBooks = await getBooksByProfile(dbProfile.id);
            setBooks(dbBooks);
            setNotFound(false);
          } else {
            setNotFound(true);
          }
        } catch (e) {
          console.error("Failed to load public user from Supabase", e);
          setNotFound(true);
        }
      } else {
        // Fallback: Check if username matches context demo user "bert"
        if (usernameParam.toLowerCase() === "bert") {
          setProfile(contextProfile);
          setBooks(contextBooks);
          setNotFound(false);
        } else {
          // In local fallback mode, any other username shows not found
          setNotFound(true);
        }
      }
      setLoading(false);
    }

    loadPublicData();
  }, [usernameParam, contextProfile, contextBooks]);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-bg-light dark:bg-bg-dark transition-colors duration-350 relative select-none">
        <div className="absolute inset-0 bg-noise opacity-[0.012] pointer-events-none mix-blend-overlay z-0" />
        
        <header className="w-full sticky top-0 z-30 border-b border-border-light/40 dark:border-border-dark/40 glass-effect py-4 px-6 z-30">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <span className="font-serif text-xl font-bold text-neutral-900 dark:text-white">
              chaptr<span className="text-brand-green">.</span>
            </span>
            <Skeleton variant="circle" className="w-8 h-8" />
          </div>
        </header>

        <main className="flex-grow max-w-4xl w-full mx-auto px-6 py-12 sm:py-20 space-y-12 z-10">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8">
            <Skeleton variant="circle" className="w-24 h-24 sm:w-28 sm:h-28 flex-shrink-0" />
            <div className="flex-grow space-y-3 w-full">
              <Skeleton variant="text" className="w-1/3 h-8" />
              <Skeleton variant="text" className="w-1/4 h-4" />
              <Skeleton variant="text" className="w-2/3 h-12" />
            </div>
          </div>
          <Divider />
          <div className="space-y-4">
            <Skeleton variant="rectangular" className="h-24" />
            <Skeleton variant="rectangular" className="h-24" />
          </div>
        </main>
      </div>
    );
  }

  // Not Found state
  if (notFound || !profile) {
    return (
      <div className="min-h-screen flex flex-col bg-bg-light dark:bg-bg-dark transition-colors duration-350 relative">
        <div className="absolute inset-0 bg-noise opacity-[0.012] pointer-events-none mix-blend-overlay z-0" />
        
        <header className="w-full sticky top-0 z-30 border-b border-border-light/40 dark:border-border-dark/40 glass-effect py-4 px-6 z-30">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <Link href="/" className="font-serif text-xl font-bold text-neutral-900 dark:text-white group select-none">
              chaptr<span className="text-brand-green">.</span>
            </Link>
            <ThemeToggle />
          </div>
        </header>

        <main className="flex-grow max-w-4xl w-full mx-auto px-6 flex items-center justify-center py-20 z-10 select-none">
          <div className="text-center space-y-6 max-w-md">
            {/* Signature dot container */}
            <div className="w-12 h-12 rounded-full bg-white dark:bg-neutral-950 border border-border-light dark:border-border-dark flex items-center justify-center relative mx-auto shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2B543A] dark:bg-brand-green animate-pulse" />
            </div>
            
            <div className="space-y-2">
              <h2 className="font-serif text-2xl font-black text-neutral-900 dark:text-white tracking-tight">
                chaptr.to/{usernameParam.toLowerCase()} is available!
              </h2>
              <p className="font-sans text-xs text-neutral-450 dark:text-neutral-500 leading-relaxed">
                This creator page hasn't been claimed yet. Create a beautiful, minimalist reading link in minutes and share the books that shaped you.
              </p>
            </div>
            
            <div className="flex justify-center">
              <Button href={`/dashboard?claim=${usernameParam.toLowerCase()}`} variant="primary">
                Claim this username
              </Button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const visibleBooks = books.filter((book) => book.display);

  // Group books by collection
  const currentlyReading = visibleBooks.filter(
    (b) => b.collection === "Currently Reading"
  );
  const favorites = visibleBooks.filter((b) => b.collection === "Favorites");
  const business = visibleBooks.filter((b) => b.collection === "Business");

  const others = visibleBooks.filter(
    (b) =>
      b.collection !== "Currently Reading" &&
      b.collection !== "Favorites" &&
      b.collection !== "Business"
  );

  return (
    <div className="min-h-screen flex flex-col bg-bg-light dark:bg-bg-dark transition-colors duration-350 relative">
      {/* Background Soft Noise Overlay */}
      <div className="absolute inset-0 bg-noise opacity-[0.012] pointer-events-none mix-blend-overlay z-0" />

      {/* Top Header Navbar */}
      <header className="w-full sticky top-0 z-30 border-b border-border-light/40 dark:border-border-dark/40 glass-effect py-4 px-6 transition-colors z-30">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/" className="font-serif text-xl font-bold text-neutral-900 dark:text-white group select-none">
            chaptr<span className="text-brand-green group-hover:scale-110 inline-block transition-transform">.</span>
          </Link>
          
          <div className="flex items-center space-x-6">
            <Link
              href="/"
              className="font-sans text-xs font-semibold tracking-wider text-neutral-500 dark:text-neutral-400 hover:text-brand-green dark:hover:text-brand-green transition-colors"
            >
              Explore
            </Link>
            <ThemeToggle />
            <Link
              href="/dashboard"
              className="font-sans text-xs font-semibold px-4.5 py-2.5 rounded-lg bg-[#2B543A] text-white hover:bg-[#1E3E2A] transition-all cursor-pointer shadow-xs"
            >
              Create your page
            </Link>
          </div>
        </div>
      </header>

      {/* Main Profile Grid */}
      <main className="flex-grow max-w-4xl w-full mx-auto px-6 py-12 sm:py-20 space-y-12 sm:space-y-16 z-10">
        
        {/* Back Link URL Bar Pill */}
        <div className="animate-fade-in select-none">
          <Link
            href="/"
            className="inline-flex items-center space-x-2.5 px-3.5 py-2 rounded-lg bg-white/40 dark:bg-neutral-900/30 border border-border-light dark:border-border-dark text-[10px] font-sans font-bold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200 transition-all shadow-2xs hover:shadow-xs group"
          >
            <Icon name="back" className="w-3 h-3 group-hover:-translate-x-0.5 transition-transform" strokeWidth="2.8" />
            <span>chaptr.to/{profile.username}</span>
            <Icon name="link" className="w-3.5 h-3.5 opacity-50 ml-1" strokeWidth="2.8" />
          </Link>
        </div>

        {/* Creator Info Section */}
        <CreatorProfile
          name={profile.name}
          bio={profile.bio}
          description={profile.description}
          avatarUrl={profile.avatarUrl}
          socials={profile.socials}
          className="pb-4"
        />

        {/* Dynamic Shelf Sections */}
        {visibleBooks.length > 0 ? (
          <div className="space-y-12 sm:space-y-16">
            {(() => {
              const renderSection = (
                title: string,
                booksList: typeof books,
                layoutType: "horizontal" | "vertical",
                showViewAll = false
              ) => {
                return (
                  <section className="space-y-6 pt-12 border-t border-border-light/60 dark:border-border-dark/60 first:border-t-0 first:pt-0">
                    <SectionHeader
                      title={title}
                      count={booksList.length > 0 ? booksList.length : undefined}
                      action={
                        showViewAll && booksList.length > 0 && (
                          <a
                            href={`#${title.toLowerCase()}`}
                            className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#2B543A] dark:text-brand-green hover:underline flex items-center space-x-1"
                          >
                            <span>View all</span>
                            <Icon name="arrow-right" className="w-3 h-3" strokeWidth="2.8" />
                          </a>
                        )
                      }
                    />

                    {booksList.length > 0 ? (
                      layoutType === "horizontal" ? (
                        <div className="space-y-4">
                          {booksList.map((book) => (
                            <BookCard
                              key={book.id}
                              title={book.title}
                              author={book.author}
                              recommendation={book.recommendation}
                              affiliateLink={book.affiliateLink}
                              coverUrl={book.coverUrl}
                              layout="horizontal"
                            />
                          ))}
                        </div>
                      ) : (
                        <div className="flex overflow-x-auto gap-5 pb-4 -mx-6 px-6 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-5 sm:gap-6 scrollbar-none snap-x">
                          {booksList.map((book) => (
                            <div key={book.id} className="min-w-[135px] max-w-[150px] sm:min-w-0 sm:max-w-none flex-shrink-0 snap-start">
                              <BookCard
                                title={book.title}
                                author={book.author}
                                recommendation={book.recommendation}
                                affiliateLink={book.affiliateLink}
                                coverUrl={book.coverUrl}
                                layout="vertical"
                              />
                            </div>
                          ))}
                        </div>
                      )
                    ) : (
                      <EmptyState
                        title={`No recommendations in ${title} yet`}
                        description={`Curate and list your ${title.toLowerCase()} recommendations in the dashboard.`}
                      />
                    )}
                  </section>
                );
              };

              return (
                <>
                  {renderSection("Currently Reading", currentlyReading, "horizontal")}
                  {renderSection("Favorites", favorites, "vertical")}
                  {renderSection("Business", business, "vertical", true)}
                  {others.length > 0 && renderSection("Other Books", others, "vertical")}
                </>
              );
            })()}
          </div>
        ) : (
          <EmptyState
            title="Your bookshelf is empty"
            description="Go to the admin dashboard to add your first book recommendation."
            action={
              <Button href="/dashboard" variant="primary">
                Add a recommendation
              </Button>
            }
          />
        )}
      </main>

      {/* Footer */}
      <footer className="py-10 border-t border-border-light/45 dark:border-border-dark/45 bg-white dark:bg-neutral-900 transition-colors z-10 select-none">
        <div className="max-w-4xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-neutral-450 dark:text-neutral-500">
          <div className="flex items-center space-x-2">
            <span className="font-serif font-bold text-sm text-neutral-800 dark:text-neutral-255">
              chaptr<span className="text-brand-green">.</span>
            </span>
            <span>&copy; {new Date().getFullYear()} — Creator bookshelf link</span>
          </div>
          <div>
            <Link href="/" className="hover:text-[#2B543A] dark:hover:text-brand-green transition-colors font-semibold">
              Create your own reading link
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
