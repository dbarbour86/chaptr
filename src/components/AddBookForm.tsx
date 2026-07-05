"use client";

import React, { useState, useEffect } from "react";
import BookCard from "./BookCard";
import Button from "./Button";
import Card from "./ui/Card";
import Icon from "@/components/ui/Icon";
import { TextField, TextArea, Select } from "@/components/ui/Input";

interface AddBookFormProps {
  onAddBook: (book: {
    title: string;
    author: string;
    recommendation: string;
    collection: string;
    affiliateLink: string;
    display: boolean;
    coverUrl?: string;
  }) => void;
  formId?: string; // To allow submitting from a header button
}

interface AutocompleteBook {
  title: string;
  author: string;
  link: string;
  coverUrl?: string;
}

export default function AddBookForm({ onAddBook, formId = "add-book-form" }: AddBookFormProps) {
  const [activeSubTab, setActiveSubTab] = useState<"search" | "manual" | "import">("search");
  
  // Form fields
  const [title, setTitle] = useState("Atomic Habits");
  const [author, setAuthor] = useState("James Clear");
  const [recommendation, setRecommendation] = useState("This book changed the way I think about getting 1% better every day. Simple ideas that actually stick.");
  const [collection, setCollection] = useState("Favorites");
  const [affiliateLink, setAffiliateLink] = useState("https://amzn.to/2J9yfYb");
  const [coverUrl, setCoverUrl] = useState("");
  const [display, setDisplay] = useState(true);

  // Search autocomplete state
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState<AutocompleteBook[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [successMessage, setSuccessMessage] = useState(false);

  // Live Open Library Autocomplete Search with Debounce
  useEffect(() => {
    if (searchQuery.trim().length < 3) {
      setSuggestions([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const delayDebounce = setTimeout(async () => {
      try {
        const response = await fetch(
          `https://openlibrary.org/search.json?q=${encodeURIComponent(
            searchQuery.trim()
          )}&limit=5`
        );
        const data = await response.json();
        
        if (data.docs) {
          const formatted: AutocompleteBook[] = data.docs.map((doc: any) => {
            const authorName = doc.author_name ? doc.author_name[0] : "Unknown Author";
            const cover = doc.cover_i
              ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`
              : "";
            
            // Build helper Amazon search url if ISBN is present, else Open Library path
            const link = doc.isbn && doc.isbn[0]
              ? `https://amazon.com/s?k=${encodeURIComponent(doc.isbn[0])}`
              : `https://openlibrary.org${doc.key}`;

            return {
              title: doc.title,
              author: authorName,
              link,
              coverUrl: cover,
            };
          });
          setSuggestions(formatted);
        } else {
          setSuggestions([]);
        }
      } catch (err) {
        console.error("Open Library autocomplete error:", err);
      } finally {
        setIsSearching(false);
      }
    }, 450); // 450ms typing debounce

    return () => clearTimeout(delayDebounce);
  }, [searchQuery]);

  const handleSelectSuggestion = (book: AutocompleteBook) => {
    setTitle(book.title);
    setAuthor(book.author);
    setAffiliateLink(book.link);
    setCoverUrl(book.coverUrl || "");
    setSearchQuery("");
    setShowSuggestions(false);
    setActiveSubTab("manual"); // Switch to manual to view filled state details
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !author || !recommendation) return;

    onAddBook({
      title,
      author,
      recommendation,
      collection,
      affiliateLink: affiliateLink || "https://amazon.com",
      display,
      coverUrl: coverUrl || "",
    });

    // Reset Form
    setTitle("");
    setAuthor("");
    setRecommendation("");
    setCollection("Favorites");
    setAffiliateLink("");
    setCoverUrl("");
    setDisplay(true);
    
    setSuccessMessage(true);
    setTimeout(() => {
      setSuccessMessage(false);
    }, 3000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Form Area */}
      <div className="lg:col-span-8 space-y-6">
        
        {/* Form Form */}
        <Card
          variant="translucent"
          className="p-6 sm:p-8"
        >
          <form
            id={formId}
            onSubmit={handleSubmit}
            onKeyDown={handleKeyDown}
            className="space-y-5"
          >
            {/* Sub Tab Switcher */}
            <div className="border-b border-neutral-100 dark:border-neutral-850 pb-3 flex space-x-6 text-xs font-sans font-bold text-neutral-400 dark:text-neutral-500 select-none">
              {[
                { id: "search", label: "Search" },
                { id: "manual", label: "Add Manually" },
                { id: "import", label: "Import" },
              ].map((tab) => {
                const active = activeSubTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveSubTab(tab.id as any)}
                    className={`pb-3 -mb-3 transition-colors relative cursor-pointer ${
                      active ? "text-neutral-900 dark:text-white" : "hover:text-neutral-600 dark:hover:text-neutral-350"
                    }`}
                  >
                    {tab.label}
                    {active && (
                      <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#2B543A] dark:bg-brand-green" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Tab 1: Search Autofill */}
            {activeSubTab === "search" && (
              <div className="relative">
                <div className="relative w-full">
                  <TextField
                    label="Search Book"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setShowSuggestions(true);
                    }}
                    onFocus={() => setShowSuggestions(true)}
                    placeholder="Search by title, author, or ISBN..."
                    icon={<Icon name="search" className="w-4 h-4" />}
                  />

                  {/* Pulsing loading dots */}
                  {isSearching && (
                    <div className="absolute right-4.5 top-[39px] flex items-center space-x-1 select-none">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse [animation-delay:-0.3s]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse [animation-delay:-0.15s]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
                    </div>
                  )}
                </div>

                {/* Autocomplete Dropdown */}
                {showSuggestions && suggestions.length > 0 && (
                  <div className="absolute z-20 w-full mt-1.5 bg-white dark:bg-neutral-900 border border-border-light dark:border-border-dark rounded-xl shadow-lg max-h-56 overflow-y-auto divide-y divide-neutral-100 dark:divide-neutral-850/50">
                    {suggestions.map((book, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelectSuggestion(book)}
                        className="w-full text-left font-sans text-xs px-4 py-3 hover:bg-neutral-50 dark:hover:bg-neutral-850/60 transition-colors flex items-center space-x-3.5 cursor-pointer"
                      >
                        {/* cover preview thumbnail */}
                        {book.coverUrl ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={book.coverUrl}
                            alt=""
                            className="w-7 h-10 object-cover rounded-xs border border-neutral-100 dark:border-neutral-800/80 flex-shrink-0"
                          />
                        ) : (
                          <div className="w-7 h-10 rounded-xs bg-[#2B543A]/10 border border-border-light dark:border-border-dark flex items-center justify-center font-serif text-[8px] text-neutral-450 flex-shrink-0">
                            Book
                          </div>
                        )}
                        
                        <div className="flex-grow min-w-0">
                          <span className="font-bold text-neutral-800 dark:text-neutral-200 block truncate">{book.title}</span>
                          <span className="text-neutral-450 dark:text-neutral-500 block mt-0.5 truncate">{book.author}</span>
                        </div>
                        
                        <span className="text-[10px] text-[#2B543A] dark:text-brand-green font-bold flex-shrink-0">
                          Autofill
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Tab 2: Manual Entries (Also shows autofilled values) */}
            {activeSubTab === "manual" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-in">
                <TextField
                  label="Book Title"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Shoe Dog"
                />
                <TextField
                  label="Author"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g. Phil Knight"
                />
              </div>
            )}

            {/* Tab 3: Import Mock */}
            {activeSubTab === "import" && (
              <div className="p-6 text-center border border-dashed border-neutral-200 dark:border-neutral-800 rounded-xl space-y-3 animate-fade-in bg-neutral-50/20">
                <svg className="w-8 h-8 text-neutral-350 mx-auto" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
                <div className="font-sans text-xs text-neutral-500 dark:text-neutral-400">
                  Import recommendations from Goodreads, StoryGraph, or Kindle. (Pro Mock)
                </div>
              </div>
            )}

            {/* Recommendation */}
            <TextArea
              label="Recommendation"
              required
              rows={3}
              value={recommendation}
              onChange={(e) => setRecommendation(e.target.value)}
              placeholder="Why do you recommend this book?"
            />

            {/* Collection & Affiliate Link */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select
                label="Collection"
                value={collection}
                onChange={(e) => setCollection(e.target.value)}
                options={[
                  { value: "Favorites", label: "Favorites" },
                  { value: "Currently Reading", label: "Currently Reading" },
                  { value: "Business", label: "Business" },
                ]}
              />

              <TextField
                label="Affiliate Link"
                value={affiliateLink}
                onChange={(e) => setAffiliateLink(e.target.value)}
                placeholder="https://amzn.to/..."
              />
            </div>

            {/* Visibility Toggle Switch */}
            <div className="flex items-center justify-between p-3.5 bg-neutral-50/50 dark:bg-neutral-950/10 border border-neutral-100 dark:border-neutral-850 rounded-xl">
              <div>
                <span className="block font-sans text-xs font-bold text-neutral-700 dark:text-neutral-250">
                  Display on my page
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDisplay(!display)}
                className={`relative inline-flex h-5.5 w-10 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  display ? "bg-brand-green" : "bg-neutral-200 dark:bg-neutral-700"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow-xs transition duration-200 ease-in-out ${
                    display ? "translate-x-4.5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            {/* Success Banner */}
            {successMessage && (
              <div className="p-3.5 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40 rounded-xl text-emerald-700 dark:text-emerald-350 text-[11px] font-sans font-bold flex items-center space-x-2 animate-fade-in">
                <Icon name="check" className="w-3.5 h-3.5 text-emerald-500" strokeWidth="2.5" />
                <span>Book saved! Your page updates instantly.</span>
              </div>
            )}

            {/* Save Button */}
            <div className="pt-3 flex justify-end">
              <Button
                type="submit"
                variant="primary"
                className="w-full sm:w-auto px-6 cursor-pointer"
              >
                Save Book Recommendation
              </Button>
            </div>
          </form>
        </Card>
      </div>

      {/* Live Preview Panel */}
      <div className="lg:col-span-4 sticky top-24 select-none hidden lg:block">
        <span className="block font-sans text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest mb-3 text-center sm:text-left">
          Live Card Preview
        </span>
        <div className="border border-border-light dark:border-border-dark p-6 rounded-2xl bg-white/40 dark:bg-neutral-900/10 backdrop-blur-md shadow-lg animate-fade-in">
          <BookCard
            title={title || "Untitled Book"}
            author={author || "Unknown Author"}
            recommendation={recommendation || "Your recommendation quote will appear here."}
            affiliateLink={affiliateLink}
            collection={collection}
            coverUrl={coverUrl}
            layout="vertical"
          />
        </div>
      </div>
    </div>
  );
}
