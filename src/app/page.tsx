"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Button from "@/components/Button";
import { useChaptr } from "@/context/ChaptrContext";
import CreatorProfile from "@/components/CreatorProfile";
import BookCard from "@/components/BookCard";

export default function Home() {
  const router = useRouter();
  const { profile, books } = useChaptr();
  const [claimName, setClaimName] = useState("");

  const handleClaimSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!claimName.trim()) return;
    router.push(`/dashboard?claim=${encodeURIComponent(claimName.trim().toLowerCase())}`);
  };

  const visibleBooks = books.filter((book) => book.display);
  const currentlyReading = visibleBooks.filter((b) => b.collection === "Currently Reading");
  const favorites = visibleBooks.filter((b) => b.collection === "Favorites").slice(0, 5);

  return (
    <div className="min-h-screen flex flex-col bg-bg-light dark:bg-bg-dark transition-colors duration-300 relative">
      {/* Background Soft Noise & Radial Gradient */}
      <div className="absolute inset-0 bg-noise opacity-[0.012] pointer-events-none mix-blend-overlay z-0" />
      
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <main className="flex-grow flex flex-col justify-center z-10">
        <section className="max-w-6xl mx-auto px-6 sm:px-8 py-20 sm:py-28 flex flex-col items-center text-center space-y-10 sm:space-y-12">
          
          {/* BETA Badge */}
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-md border border-neutral-200/50 dark:border-neutral-800 bg-white/50 dark:bg-neutral-900/50 text-neutral-500 dark:text-neutral-400 text-[9px] font-sans font-bold tracking-[0.2em] uppercase select-none animate-fade-in premium-shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2B543A] dark:bg-brand-green" />
            <span>BETA</span>
          </div>

          {/* Headline */}
          <h1 className="font-serif text-4xl sm:text-6xl font-black text-neutral-900 dark:text-neutral-50 tracking-tight leading-[1.08] max-w-4xl animate-slide-up">
            Share the books <br className="hidden sm:inline" />
            that shaped you.
          </h1>

          {/* Subtext */}
          <p className="font-sans text-xs sm:text-sm md:text-base text-neutral-450 dark:text-neutral-500 font-semibold tracking-wide leading-relaxed max-w-xl mx-auto animate-fade-in [animation-delay:200ms]">
            The simplest way for writers, curators, and creators to share the books that shaped them. Create a beautiful, one-page library link in minutes.
          </p>

          {/* Username Claim Input */}
          <form
            onSubmit={handleClaimSubmit}
            className="w-full max-w-md flex flex-col sm:flex-row gap-3 bg-white dark:bg-neutral-900/90 p-2 rounded-xl border border-border-light dark:border-border-dark premium-shadow focus-within:border-brand-green/45 focus-within:ring-1 focus-within:ring-brand-green/20 transition-all duration-300 animate-fade-in [animation-delay:300ms]"
          >
            <div className="flex items-center flex-grow px-3 py-2.5 sm:py-0">
              <span className="font-sans text-sm font-bold text-neutral-400 dark:text-neutral-550 select-none">
                chaptr.to/
              </span>
              <input
                type="text"
                required
                placeholder="yourname"
                value={claimName}
                onChange={(e) => setClaimName(e.target.value.replace(/[^a-zA-Z0-9_-]/g, ""))}
                className="w-full font-sans text-sm font-semibold bg-transparent text-neutral-805 dark:text-neutral-100 placeholder-neutral-300 dark:placeholder-neutral-600 focus:outline-none ml-0.5"
              />
            </div>
            <Button
              type="submit"
              variant="primary"
              className="py-3 px-6 sm:py-2.5 text-sm font-bold w-full sm:w-auto bg-[#2B543A] hover:bg-[#1E3E2A] cursor-pointer"
            >
              Claim your page
            </Button>
          </form>

          {/* Avatars + Rating Row */}
          <div className="flex flex-col items-center gap-2 pt-1 animate-fade-in [animation-delay:400ms]">
            <div className="flex items-center space-x-2.5">
              {/* Overlapping Creator Avatars */}
              <div className="flex -space-x-2">
                {[
                  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=face",
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
                  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face",
                  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face"
                ].map((url, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={i}
                    src={url}
                    alt="Creator avatar"
                    className="w-6.5 h-6.5 rounded-full border-2 border-white dark:border-neutral-900 object-cover select-none"
                  />
                ))}
              </div>
              
              {/* 5 Stars */}
              <div className="flex items-center text-amber-500 gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-3 h-3 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
            <p className="font-sans text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest select-none">
              Join 1,200+ creators on Chaptr
            </p>
          </div>

          {/* Browser Mock Preview Container (With 3D perspective and Tilt) */}
          <div className="w-full max-w-4xl pt-12 px-2 sm:px-4 animate-slide-up [animation-delay:500ms]" style={{ perspective: "1500px" }}>
            
            {/* Browser Frame */}
            <div
              className="relative border border-border-light/70 dark:border-neutral-850/80 rounded-2xl overflow-hidden premium-shadow-lg bg-white/40 dark:bg-neutral-900/10 text-left transition-all duration-700 ease-out hover:scale-[1.005] hover:-translate-y-1.5 hover:rotate-0"
              style={{
                transform: "rotateX(5deg) rotateY(-2.5deg) rotateZ(0.5deg)",
                transformStyle: "preserve-3d"
              }}
            >
              
              {/* Glass Reflections Overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 opacity-30 pointer-events-none mix-blend-overlay z-20" />

              {/* Browser Header address bar */}
              <div className="bg-neutral-100/80 dark:bg-neutral-900/60 border-b border-border-light dark:border-border-dark px-4 py-3 flex items-center justify-between select-none">
                {/* 3 dots */}
                <div className="flex items-center space-x-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400/85 block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/85 block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-400/85 block" />
                </div>
                
                {/* URL Bar */}
                <div className="bg-white/90 dark:bg-neutral-950/60 border border-neutral-200/40 dark:border-neutral-800/80 px-5 py-1.5 rounded-md text-[10px] font-sans font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 flex items-center justify-center space-x-1.5 w-52 sm:w-64 text-center">
                  <svg className="w-3.5 h-3.5 opacity-60" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                  </svg>
                  <span>chaptr.to/bert</span>
                </div>

                <div className="w-12" />
              </div>

              {/* Browser Content Area */}
              <div className="bg-[#FAF9F6] dark:bg-[#0A0A0A] p-6 sm:p-10 space-y-10 max-h-[480px] overflow-y-auto transition-colors duration-300">
                {/* Creator profile */}
                <CreatorProfile
                  name={profile.name}
                  bio={profile.bio}
                  description={profile.description}
                  avatarUrl={profile.avatarUrl}
                  socials={profile.socials}
                />

                {/* Currently reading */}
                {currentlyReading.length > 0 && (
                  <div className="space-y-4 pt-6 border-t border-neutral-150 dark:border-neutral-900/60">
                    <h4 className="font-serif text-sm font-extrabold text-neutral-900 dark:text-white">
                      Currently Reading
                    </h4>
                    <BookCard
                      title={currentlyReading[0].title}
                      author={currentlyReading[0].author}
                      recommendation={currentlyReading[0].recommendation}
                      affiliateLink={currentlyReading[0].affiliateLink}
                      coverUrl={currentlyReading[0].coverUrl}
                      layout="horizontal"
                    />
                  </div>
                )}

                {/* Favorites row */}
                {favorites.length > 0 && (
                  <div className="space-y-4 pt-6 border-t border-neutral-150 dark:border-neutral-900/60">
                    <h4 className="font-serif text-sm font-extrabold text-neutral-900 dark:text-white">
                      Favorites
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                      {favorites.map((book) => (
                        <BookCard
                          key={book.id}
                          title={book.title}
                          author={book.author}
                          recommendation={book.recommendation}
                          affiliateLink={book.affiliateLink}
                          coverUrl={book.coverUrl}
                          layout="vertical"
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

            </div>
          </div>

          {/* Social Proof Brand Row */}
          <div className="w-full pt-20 pb-8 border-t border-border-light/45 dark:border-border-dark/45 mt-20 text-center space-y-5 animate-fade-in [animation-delay:600ms]">
            <span className="font-sans text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest block">
              Loved by readers. Trusted by creators.
            </span>
            <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 pt-2 text-neutral-400 dark:text-neutral-600 font-sans text-[11px] font-extrabold tracking-[0.25em] uppercase select-none">
              <span className="hover:text-neutral-850 dark:hover:text-neutral-350 transition-colors">TIM FERRISS</span>
              <span className="hover:text-neutral-850 dark:hover:text-neutral-350 transition-colors">Ali Abdaal</span>
              <span className="hover:text-neutral-850 dark:hover:text-neutral-350 transition-colors">My First Million</span>
              <span className="hover:text-neutral-850 dark:hover:text-neutral-350 transition-colors">GARYVEE</span>
            </div>
          </div>

        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border-light/45 dark:border-border-dark/45 py-10 bg-white dark:bg-neutral-900 transition-colors">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-neutral-400 dark:text-neutral-500">
          <div className="flex items-center space-x-2">
            <span className="font-serif font-bold text-sm text-neutral-800 dark:text-neutral-255">
              chaptr<span className="text-brand-green">.</span>
            </span>
            <span>&copy; {new Date().getFullYear()} — All rights reserved.</span>
          </div>
          <div className="flex space-x-6 font-semibold">
            <a href="#" className="hover:text-brand-green transition-colors">Privacy</a>
            <a href="#" className="hover:text-brand-green transition-colors">Terms</a>
            <a href="#" className="hover:text-brand-green transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
