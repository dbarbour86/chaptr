"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import DashboardSidebar, { DashboardTab } from "@/components/DashboardSidebar";
import AddBookForm from "@/components/AddBookForm";
import ThemeToggle from "@/components/ThemeToggle";
import Button from "@/components/Button";
import { useChaptr } from "@/context/ChaptrContext";
import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import { TextField, TextArea } from "@/components/ui/Input";

function DashboardContent() {
  const searchParams = useSearchParams();
  const { profile, books, addBook, updateProfile, deleteBook, resetToDefault } = useChaptr();
  const [activeTab, setActiveTab] = useState<DashboardTab>("books"); // Default to books tab as in mockup
  const [claimMessage, setClaimMessage] = useState("");

  // Profile fields state
  const [pName, setPName] = useState(profile.name);
  const [pBio, setPBio] = useState(profile.bio);
  const [pDesc, setPDesc] = useState(profile.description);
  const [pAvatar, setPAvatar] = useState(profile.avatarUrl);
  const [pTwitter, setPTwitter] = useState(profile.socials.twitter || "");
  const [pInstagram, setPInstagram] = useState(profile.socials.instagram || "");
  const [pLinkedin, setPLinkedin] = useState(profile.socials.linkedin || "");

  // Sync state if context updates
  useEffect(() => {
    setPName(profile.name);
    setPBio(profile.bio);
    setPDesc(profile.description);
    setPAvatar(profile.avatarUrl);
    setPTwitter(profile.socials.twitter || "");
    setPInstagram(profile.socials.instagram || "");
    setPLinkedin(profile.socials.linkedin || "");
  }, [profile]);

  // Handle URL Claim
  useEffect(() => {
    const claim = searchParams.get("claim");
    if (claim) {
      const formattedName = claim.charAt(0).toUpperCase() + claim.slice(1);
      updateProfile({
        username: claim.toLowerCase(),
        name: formattedName,
      });
      setClaimMessage(`Congrats! Your reading link: chaptr.to/${claim.toLowerCase()} has been secured.`);
      setActiveTab("books");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: pName,
      bio: pBio,
      avatarUrl: pAvatar,
      description: pDesc,
      socials: {
        twitter: pTwitter,
        instagram: pInstagram,
        linkedin: pLinkedin,
      },
    });
    alert("Profile settings saved successfully!");
  };

  const handleReset = () => {
    if (
      window.confirm(
        "Are you sure you want to reset all data back to the default profile?"
      )
    ) {
      resetToDefault();
      alert("Demo data reset complete!");
    }
  };

  return (
    <div className="min-h-screen bg-bg-light dark:bg-bg-dark transition-colors duration-300 relative flex flex-col">
      {/* Background Soft Noise Overlay */}
      <div className="absolute inset-0 bg-noise opacity-[0.012] pointer-events-none mix-blend-overlay z-0" />

      {/* Top Header Navbar */}
      <header className="sticky top-0 z-40 w-full border-b border-border-light/40 dark:border-border-dark/40 glass-effect py-4 px-6 select-none">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="font-serif text-xl font-bold text-neutral-900 dark:text-white group select-none">
            chaptr<span className="text-brand-green group-hover:scale-110 inline-block transition-transform">.</span>
          </Link>

          <div className="flex items-center space-x-4">
            {/* Public Profile Shortcut */}
            <Button
              href={`/${profile.username}`}
              variant="outline"
              className="px-3.5 py-1.5 text-xs font-semibold"
            >
              View Public Page
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main content grid */}
      <main className="flex-grow max-w-6xl w-full mx-auto px-6 pt-10 pb-24 md:pb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 z-10">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3">
          <DashboardSidebar activeTab={activeTab} setActiveTab={setActiveTab} username={profile.username} />
        </aside>

        {/* Workspace Panels */}
        <div className="lg:col-span-9 space-y-6">
          {/* Claim message banner */}
          {claimMessage && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40 rounded-xl text-emerald-700 dark:text-emerald-350 text-xs font-sans font-bold flex items-center space-x-2 animate-fade-in shadow-2xs">
              <Icon name="check" className="w-4 h-4 text-emerald-500" strokeWidth="2.8" />
              <span>{claimMessage}</span>
            </div>
          )}

          {/* TAB 1: PROFILE EDITOR */}
          {activeTab === "overview" && (
            <div className="space-y-6 animate-fade-in">
              {/* Profile statistics cards */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: "Book Recommendations", val: books.length },
                  { label: "Visible Shelf Categories", val: Array.from(new Set(books.filter(b => b.display).map(b => b.collection))).length },
                  { label: "Affiliate Click Count", val: 342 }, // Mock stats
                ].map((stat, idx) => (
                  <Card key={idx} variant="translucent" className="p-4 flex flex-col justify-center select-none text-left">
                    <span className="font-sans text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider leading-none">
                      {stat.label}
                    </span>
                    <span className="font-serif text-2xl font-black text-neutral-900 dark:text-white mt-1.5">
                      {stat.val}
                    </span>
                  </Card>
                ))}
              </div>

              {/* Quick Profile Editor */}
              <Card variant="translucent" className="p-6 sm:p-8 space-y-6">
                <div>
                  <h3 className="font-serif text-xl font-bold text-neutral-900 dark:text-white mb-1">
                    Profile Details
                  </h3>
                  <p className="font-sans text-xs text-neutral-500 dark:text-neutral-455">
                    Customize how you look to visitors on your public recommendation link.
                  </p>
                </div>

                <form onSubmit={handleProfileSave} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <TextField
                      label="Display Name"
                      type="text"
                      value={pName}
                      onChange={(e) => setPName(e.target.value)}
                    />
                    <TextField
                      label="Short Bio / Tagline"
                      type="text"
                      value={pBio}
                      onChange={(e) => setPBio(e.target.value)}
                    />
                  </div>

                  <TextField
                    label="Avatar Image URL"
                    type="url"
                    value={pAvatar}
                    onChange={(e) => setPAvatar(e.target.value)}
                  />

                  <TextArea
                    label="Intro / Description"
                    rows={3}
                    value={pDesc}
                    onChange={(e) => setPDesc(e.target.value)}
                  />

                  <div className="pt-2">
                    <span className="block font-sans text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-3">
                      Social Handles
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <TextField
                        label="Twitter Link"
                        type="url"
                        value={pTwitter}
                        onChange={(e) => setPTwitter(e.target.value)}
                        placeholder="https://twitter.com/..."
                      />
                      <TextField
                        label="Instagram Link"
                        type="url"
                        value={pInstagram}
                        onChange={(e) => setPInstagram(e.target.value)}
                        placeholder="https://instagram.com/..."
                      />
                      <TextField
                        label="LinkedIn Link"
                        type="url"
                        value={pLinkedin}
                        onChange={(e) => setPLinkedin(e.target.value)}
                        placeholder="https://linkedin.com/in/..."
                      />
                    </div>
                  </div>

                  <div className="pt-4">
                    <Button type="submit" variant="primary" className="px-6 cursor-pointer">
                      Save Profile Settings
                    </Button>
                  </div>
                </form>
              </Card>
            </div>
          )}

          {/* TAB 2: BOOKS */}
          {activeTab === "books" && (
            <div className="space-y-8 animate-fade-in">
              {/* AddBookForm (Save triggers form submit) */}
              <AddBookForm onAddBook={addBook} formId="add-book-form" />

              {/* Books List Panel */}
              <Card variant="translucent" className="p-6 sm:p-8 space-y-6">
                <div>
                  <h3 className="font-serif text-xl font-bold text-neutral-900 dark:text-white mb-1">
                    Manage Recommendations
                  </h3>
                  <p className="font-sans text-xs text-neutral-500 dark:text-neutral-455">
                    Here are all the books currently added to your shelf. You can edit their visibility or delete recommendations.
                  </p>
                </div>

                {books.length > 0 ? (
                  <div className="divide-y divide-neutral-100 dark:divide-neutral-850/60 space-y-4">
                    {books.map((book) => (
                      <div
                        key={book.id}
                        className="flex items-center justify-between py-4 first:pt-0 last:pb-0 gap-4 animate-fade-in"
                      >
                        <div className="flex items-center space-x-4 min-w-0">
                          {/* Book cover thumbnail */}
                          <div className="w-8 h-12 flex-shrink-0 relative shadow-2xs">
                            <div className="w-full h-full rounded-xs bg-[#2D3A31] border border-black/25 flex items-center justify-center text-[7px] text-amber-50 font-serif font-bold px-0.5 text-center leading-none">
                              {book.title.slice(0, 4)}..
                            </div>
                          </div>
                          
                          <div className="min-w-0">
                            <h4 className="font-serif text-sm font-bold text-neutral-805 dark:text-neutral-200 truncate leading-snug">
                              {book.title}
                            </h4>
                            <p className="font-sans text-xs text-neutral-400 dark:text-neutral-500 font-medium truncate">
                              by {book.author} • {book.collection}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-3 flex-shrink-0">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[9px] font-sans font-semibold uppercase tracking-wider ${
                              book.display
                                ? "bg-emerald-55/10 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-450 border border-emerald-100 dark:border-emerald-900/30"
                                : "bg-neutral-100 dark:bg-neutral-800 text-neutral-400 border border-neutral-200 dark:border-neutral-750"
                            }`}
                          >
                            {book.display ? "Visible" : "Hidden"}
                          </span>
                          <button
                            onClick={() => {
                              if (window.confirm(`Are you sure you want to delete the book recommendation "${book.title}"?`)) {
                                deleteBook(book.id);
                              }
                            }}
                            className="p-2 rounded-lg text-neutral-500 hover:text-red-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:text-red-400 dark:hover:bg-neutral-900/50 transition-all cursor-pointer"
                            title="Delete book recommendation"
                            aria-label={`Delete ${book.title} recommendation`}
                          >
                            <Icon name="trash" className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-10 text-neutral-450 dark:text-neutral-500 font-sans text-xs">
                    No books recommendations on your list. Use the form above to add some!
                  </div>
                )}
              </Card>
            </div>
          )}

          {/* TAB 3: COLLECTIONS */}
          {activeTab === "collections" && (
            <Card variant="translucent" className="p-6 sm:p-8 space-y-6 animate-fade-in">
              <div>
                <h3 className="font-serif text-xl font-bold text-neutral-900 dark:text-white mb-1">
                  Book Collections
                </h3>
                <p className="font-sans text-xs text-neutral-500 dark:text-neutral-455">
                  Collections help group your recommendations into sections (shelves) on your public profile.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  { name: "Currently Reading", desc: "Books you are currently working through", count: books.filter((b) => b.collection === "Currently Reading").length },
                  { name: "Favorites", desc: "Your all-time core recommendation books", count: books.filter((b) => b.collection === "Favorites").length },
                  { name: "Business", desc: "Professional, career-building, and finance recommendations", count: books.filter((b) => b.collection === "Business").length },
                ].map((col, idx) => (
                  <div key={idx} className="border border-border-light dark:border-border-dark p-5 rounded-2xl bg-neutral-50/30 dark:bg-neutral-950/10 flex flex-col justify-between">
                    <div>
                      <h4 className="font-serif text-base font-bold text-neutral-805 dark:text-neutral-150 mb-1">{col.name}</h4>
                      <p className="font-sans text-[11px] text-neutral-450 dark:text-neutral-500 leading-snug">{col.desc}</p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-neutral-100 dark:border-neutral-800/40 pt-3">
                      <span className="font-sans text-xs text-neutral-400">Listed Books</span>
                      <span className="font-sans text-xs font-bold text-brand-green">{col.count}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* TAB 4: APPEARANCE */}
          {activeTab === "appearance" && (
            <Card variant="translucent" className="p-6 sm:p-8 space-y-6 animate-fade-in">
              <div>
                <h3 className="font-serif text-xl font-bold text-neutral-900 dark:text-white mb-1">
                  Design & Theme Selection
                </h3>
                <p className="font-sans text-xs text-neutral-500 dark:text-neutral-455">
                  Select styling options and themes for your public links (Pro configuration mock).
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { name: "Premium Minimalist", desc: "Light off-white, dark charcoal background. Serif typography. (Active)", active: true },
                  { name: "Forest Sage (Pro)", desc: "Soft sage green background, muted cedar typography. Gold accents.", active: false },
                  { name: "Editorial Linen (Pro)", desc: "Textured paper background, heavy serif typography. Classic ink tones.", active: false },
                  { name: "Neo brutalist (Pro)", desc: "High contrast borders, vibrant yellow buttons, solid sans fonts.", active: false },
                ].map((theme, idx) => (
                  <div
                    key={idx}
                    className={`p-5 rounded-2xl border flex flex-col justify-between select-none ${
                      theme.active
                        ? "border-brand-green bg-brand-green/5 dark:bg-brand-green/10"
                        : "border-border-light dark:border-border-dark opacity-65"
                    }`}
                  >
                    <div>
                      <h4 className="font-serif text-sm font-bold text-neutral-805 dark:text-neutral-150 mb-1">{theme.name}</h4>
                      <p className="font-sans text-xs text-neutral-400 dark:text-neutral-500 leading-normal">{theme.desc}</p>
                    </div>
                    {theme.active && (
                      <span className="self-start text-[9px] font-sans font-bold text-brand-green uppercase tracking-wider mt-3">
                        Selected Theme
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* TAB 5: SETTINGS */}
          {activeTab === "settings" && (
            <Card variant="translucent" className="p-6 sm:p-8 space-y-6 animate-fade-in">
              <div>
                <h3 className="font-serif text-xl font-bold text-neutral-900 dark:text-white mb-1">
                  Settings & Utilities
                </h3>
                <p className="font-sans text-xs text-neutral-500 dark:text-neutral-455">
                  System settings and developer diagnostic utilities for the Chaptr MVP mockup.
                </p>
              </div>

              {/* Reset Tool */}
              <div className="p-5 border border-red-200/50 dark:border-red-900/30 bg-red-50/20 dark:bg-red-950/10 rounded-2xl space-y-4">
                <div>
                  <h4 className="font-sans text-sm font-bold text-red-600 dark:text-red-400 mb-1">
                    Danger Zone: Reset Demo Data
                  </h4>
                  <p className="font-sans text-xs text-neutral-500 dark:text-neutral-450 leading-normal">
                    This button resets the local storage data back to the default profile (Bert Kreischer) and his original 8 books, overwriting any custom profile changes or added books. Use this to reset the demo cleanly.
                  </p>
                </div>
                <Button onClick={handleReset} variant="outline" className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white dark:hover:text-black text-xs font-semibold py-2.5">
                  Reset local storage to Default Profile
                </Button>
              </div>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-bg-light dark:bg-bg-dark">
        <div className="animate-pulse font-serif text-lg font-semibold text-neutral-600 dark:text-neutral-400">
          Loading dashboard...
        </div>
      </div>
    }>
      <DashboardContent />
    </Suspense>
  );
}
