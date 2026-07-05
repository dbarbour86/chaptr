"use client";

import React, { useState } from "react";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import Button from "@/components/Button";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Divider from "@/components/ui/Divider";
import EmptyState from "@/components/ui/EmptyState";
import SectionHeader from "@/components/ui/SectionHeader";
import Skeleton from "@/components/ui/Skeleton";
import Icon from "@/components/ui/Icon";
import { TextField, TextArea, Select } from "@/components/ui/Input";

export default function DesignSystemPage() {
  const [inputText, setInputText] = useState("");
  const [selectVal, setSelectVal] = useState("Favorites");

  return (
    <div className="min-h-screen bg-bg-light dark:bg-bg-dark transition-colors duration-300 relative">
      <div className="absolute inset-0 bg-noise opacity-[0.012] pointer-events-none mix-blend-overlay z-0" />

      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b border-border-light/40 dark:border-border-dark/40 glass-effect py-4 px-6 select-none">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-1.5 group">
            <span className="font-serif text-lg font-black tracking-tight text-neutral-900 dark:text-white">
              chaptr
              <span className="text-brand-green group-hover:scale-125 inline-block transition-transform duration-200">.</span>
            </span>
            <span className="text-[9px] font-sans font-bold uppercase tracking-wider bg-neutral-100 dark:bg-neutral-900 px-2 py-0.5 border border-border-light/40 dark:border-border-dark/40 rounded-md text-neutral-450 dark:text-neutral-450">
              System
            </span>
          </Link>
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <Button href="/" variant="secondary" className="px-3.5 py-1.5">
              Back to App
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <div className="max-w-6xl mx-auto px-6 sm:px-8 pt-12 sm:pt-16 pb-8 border-b border-border-light/40 dark:border-border-dark/40 text-left space-y-4">
        <h1 className="font-serif text-4xl sm:text-5xl font-black tracking-tight text-neutral-900 dark:text-white">
          Chaptr Design System
        </h1>
        <p className="font-sans text-sm text-neutral-450 dark:text-neutral-500 max-w-xl font-medium tracking-wide leading-relaxed">
          The visual foundations, atomic design tokens, and reusable components that craft a quiet, editorial curatorial experience for books.
        </p>
      </div>

      {/* Layout Content */}
      <div className="max-w-6xl mx-auto px-6 sm:px-8 py-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Sidebar Menu */}
        <aside className="lg:col-span-3 space-y-8 select-none hidden lg:block">
          <div className="sticky top-28 space-y-6">
            <div className="space-y-2">
              <h4 className="font-sans text-[10px] font-bold text-neutral-400 dark:text-neutral-550 uppercase tracking-widest">
                Design Tokens
              </h4>
              <nav className="flex flex-col space-y-1">
                <a href="#typography" className="font-sans text-xs font-semibold text-neutral-500 hover:text-[#2B543A] dark:hover:text-brand-green py-1">Typography Scale</a>
                <a href="#colors" className="font-sans text-xs font-semibold text-neutral-500 hover:text-[#2B543A] dark:hover:text-brand-green py-1">Color Palette</a>
                <a href="#spacing" className="font-sans text-xs font-semibold text-neutral-500 hover:text-[#2B543A] dark:hover:text-brand-green py-1">Spacing & Grid</a>
                <a href="#radius" className="font-sans text-xs font-semibold text-neutral-500 hover:text-[#2B543A] dark:hover:text-brand-green py-1">Radii & Elevation</a>
              </nav>
            </div>

            <div className="space-y-2">
              <h4 className="font-sans text-[10px] font-bold text-neutral-400 dark:text-neutral-555">
                Branding Rules
              </h4>
              <nav className="flex flex-col space-y-1">
                <a href="#logo" className="font-sans text-xs font-semibold text-neutral-500 hover:text-[#2B543A] dark:hover:text-brand-green py-1">Logo Usage</a>
              </nav>
            </div>

            <div className="space-y-2">
              <h4 className="font-sans text-[10px] font-bold text-neutral-400 dark:text-neutral-555">
                UI Components
              </h4>
              <nav className="flex flex-col space-y-1">
                <a href="#buttons" className="font-sans text-xs font-semibold text-neutral-500 hover:text-[#2B543A] dark:hover:text-brand-green py-1">Buttons & Badges</a>
                <a href="#inputs" className="font-sans text-xs font-semibold text-neutral-500 hover:text-[#2B543A] dark:hover:text-brand-green py-1">Inputs & Fields</a>
                <a href="#cards" className="font-sans text-xs font-semibold text-neutral-500 hover:text-[#2B543A] dark:hover:text-brand-green py-1">Cards & Headers</a>
                <a href="#skeletons" className="font-sans text-xs font-semibold text-neutral-500 hover:text-[#2B543A] dark:hover:text-brand-green py-1">Skeletons & Empty States</a>
              </nav>
            </div>
          </div>
        </aside>

        {/* Showcases */}
        <main className="lg:col-span-9 space-y-16 pb-24">

          {/* Section: Typography */}
          <section id="typography" className="space-y-6 scroll-mt-24">
            <SectionHeader title="1. Typography Scale" />
            <Card variant="translucent" className="p-6 sm:p-8 space-y-6">
              <div className="space-y-1.5 pb-4 border-b border-neutral-100 dark:border-neutral-900/60">
                <span className="font-sans text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">Display Heading (Playfair Display / Serif)</span>
                <h1 className="font-serif text-4xl sm:text-5xl font-black text-neutral-900 dark:text-neutral-100 tracking-tight leading-[1.08]">
                  chaptr.
                </h1>
              </div>
              <div className="space-y-1.5 pb-4 border-b border-neutral-100 dark:border-neutral-900/60">
                <span className="font-sans text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">Section Heading (Playfair Display / Serif)</span>
                <h2 className="font-serif text-lg sm:text-xl font-extrabold text-neutral-900 dark:text-neutral-100">
                  Currently Reading
                </h2>
              </div>
              <div className="space-y-1.5 pb-4 border-b border-neutral-100 dark:border-neutral-900/60">
                <span className="font-sans text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">Item Title (Playfair Display / Serif)</span>
                <h3 className="font-serif text-sm sm:text-base font-bold text-neutral-900 dark:text-neutral-100">
                  Atomic Habits
                </h3>
              </div>
              <div className="space-y-1.5 pb-4 border-b border-neutral-100 dark:border-neutral-900/60">
                <span className="font-sans text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">Body copy (Inter / Sans-Serif)</span>
                <p className="font-sans text-xs sm:text-sm text-neutral-600 dark:text-neutral-350 leading-relaxed max-w-xl">
                  Your recommendations. Your voice. All in one place. Create a minimal Carrd-inspired reading link in seconds.
                </p>
              </div>
              <div className="space-y-1.5">
                <span className="font-sans text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">Kickers / Labels (Inter / Sans-Serif)</span>
                <div className="font-sans text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest">
                  JOIN 1,200+ CREATORS ON CHAPTR
                </div>
              </div>
            </Card>
          </section>

          {/* Section: Colors */}
          <section id="colors" className="space-y-6 scroll-mt-24">
            <SectionHeader title="2. Color Palette" />
            <Card variant="translucent" className="p-6 sm:p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Sage Swatch */}
                <div className="space-y-3">
                  <div className="h-20 rounded-xl bg-[#2B543A] border border-[#2B543A]/30 relative overflow-hidden shadow-2xs flex items-end p-3">
                    <span className="text-[10px] font-sans font-bold text-white uppercase tracking-widest">#2B543A</span>
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-neutral-900 dark:text-white">Forest Sage</h4>
                    <p className="font-sans text-[11px] text-neutral-450 dark:text-neutral-500 leading-snug mt-0.5">Primary committed accent. Used on ≤10% of elements (CTAs, headers, active tabs).</p>
                  </div>
                </div>

                {/* Light Swatch */}
                <div className="space-y-3">
                  <div className="h-20 rounded-xl bg-[#FAF9F6] border border-neutral-200 relative overflow-hidden shadow-2xs flex items-end p-3">
                    <span className="text-[10px] font-sans font-bold text-neutral-900 uppercase tracking-widest">#FAF9F6</span>
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-neutral-900 dark:text-white">Off-White Paper</h4>
                    <p className="font-sans text-[11px] text-neutral-450 dark:text-neutral-500 leading-snug mt-0.5">Light mode page backdrop. Simulates editorial textured book sheets.</p>
                  </div>
                </div>

                {/* Dark Swatch */}
                <div className="space-y-3">
                  <div className="h-20 rounded-xl bg-[#0A0A0A] border border-neutral-900 relative overflow-hidden shadow-2xs flex items-end p-3">
                    <span className="text-[10px] font-sans font-bold text-white uppercase tracking-widest">#0A0A0A</span>
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-neutral-900 dark:text-white">Midnight Charcoal</h4>
                    <p className="font-sans text-[11px] text-neutral-450 dark:text-neutral-500 leading-snug mt-0.5">Dark mode page backdrop. Diffuses light and provides deep ink contrast.</p>
                  </div>
                </div>

              </div>

              {/* Tonal ramp visualization */}
              <div className="space-y-2">
                <span className="font-sans text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider block">Accent Tonal Ramps</span>
                <div className="flex h-6 rounded-lg overflow-hidden border border-border-light dark:border-border-dark">
                  <span className="flex-1 bg-[#0e2115]" />
                  <span className="flex-1 bg-[#1a3423]" />
                  <span className="flex-1 bg-[#2b543a]" />
                  <span className="flex-1 bg-[#3f7956]" />
                  <span className="flex-1 bg-[#5f9f77]" />
                  <span className="flex-1 bg-[#89c49e]" />
                  <span className="flex-1 bg-[#bce4cb]" />
                  <span className="flex-1 bg-[#e8f7ee]" />
                </div>
              </div>
            </Card>
          </section>

          {/* Section: Spacing & Grid */}
          <section id="spacing" className="space-y-6 scroll-mt-24">
            <SectionHeader title="3. Spacing & Grid System" />
            <Card variant="translucent" className="p-6 sm:p-8 space-y-6">
              <div className="space-y-4">
                <p className="font-sans text-xs text-neutral-450 dark:text-neutral-500 max-w-xl">
                  We use an 8px spacing grid for margins and paddings, establishing consistent rhythm. Here are the visual sizes in our system:
                </p>
                <div className="space-y-3.5">
                  {[
                    { label: "sm (8px)", w: "w-2" },
                    { label: "md (16px)", w: "w-4" },
                    { label: "lg (24px)", w: "w-6" },
                    { label: "xl (32px)", w: "w-8" },
                    { label: "xxl (48px)", w: "w-12" },
                  ].map((space, idx) => (
                    <div key={idx} className="flex items-center space-x-4">
                      <span className="w-24 text-[10px] font-sans font-bold text-neutral-400 dark:text-neutral-500 uppercase">{space.label}</span>
                      <div className={`h-4 bg-[#2B543A] rounded-sm ${space.w}`} />
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </section>

          {/* Section: Radii & Elevation */}
          <section id="radius" className="space-y-6 scroll-mt-24">
            <SectionHeader title="4. Radii & Shadows" />
            <Card variant="translucent" className="p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Radii */}
                <div className="space-y-3">
                  <span className="font-sans text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider block">Corner Radii Scale</span>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="aspect-square bg-white dark:bg-neutral-900 border border-border-light dark:border-border-dark rounded-sm flex items-center justify-center text-[10px] font-sans font-bold text-neutral-400">
                      sm (4px)
                    </div>
                    <div className="aspect-square bg-white dark:bg-neutral-900 border border-border-light dark:border-border-dark rounded-md flex items-center justify-center text-[10px] font-sans font-bold text-neutral-400">
                      md (8px)
                    </div>
                    <div className="aspect-square bg-white dark:bg-neutral-900 border border-border-light dark:border-border-dark rounded-2xl flex items-center justify-center text-[10px] font-sans font-bold text-neutral-400">
                      lg (16px)
                    </div>
                  </div>
                </div>

                {/* Elevation */}
                <div className="space-y-3">
                  <span className="font-sans text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider block">Elevation Shadows</span>
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-white dark:bg-neutral-900 border border-border-light dark:border-border-dark premium-shadow-sm text-xs font-sans font-bold text-neutral-400">
                      Tactile Lift (.premium-shadow-sm)
                    </div>
                    <div className="p-4 rounded-xl bg-white dark:bg-neutral-900 border border-border-light/70 dark:border-border-dark premium-shadow text-xs font-sans font-bold text-neutral-400">
                      Premium Glow (.premium-shadow)
                    </div>
                  </div>
                </div>

              </div>
            </Card>
          </section>

          {/* Section: Logo System */}
          <section id="logo" className="space-y-6 scroll-mt-24">
            <SectionHeader title="5. Logo System" />
            <Card variant="translucent" className="p-6 sm:p-8 space-y-10">
              
              {/* Logo Presentation */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Wordmarks */}
                <div className="space-y-4">
                  <span className="font-sans text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider block">Primary Wordmarks</span>
                  
                  {/* Light Mode Wordmark */}
                  <div className="p-6 rounded-xl bg-white border border-border-light flex items-center justify-center premium-shadow-sm">
                    <span className="font-serif text-2xl font-black text-neutral-900 tracking-tight">
                      chaptr<span className="text-[#2B543A]">.</span>
                    </span>
                  </div>

                  {/* Dark Mode Wordmark */}
                  <div className="p-6 rounded-xl bg-neutral-950 border border-neutral-850 flex items-center justify-center shadow-lg">
                    <span className="font-serif text-2xl font-black text-neutral-100 tracking-tight">
                      chaptr<span className="text-brand-green">.</span>
                    </span>
                  </div>
                </div>

                {/* Standalone Dot Icons */}
                <div className="space-y-4">
                  <span className="font-sans text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider block">Standalone Dot Icons</span>
                  <div className="p-10 rounded-xl bg-white/40 dark:bg-neutral-950/20 border border-border-light dark:border-border-dark flex items-center justify-center gap-8 premium-shadow-sm">
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-10 h-10 rounded-full bg-white border border-neutral-200 flex items-center justify-center shadow-2xs">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#2B543A]" />
                      </div>
                      <span className="text-[9px] font-sans font-bold text-neutral-400 uppercase tracking-wider">Light container</span>
                    </div>
                    
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-850 flex items-center justify-center shadow-2xs">
                        <span className="w-2.5 h-2.5 rounded-full bg-brand-green" />
                      </div>
                      <span className="text-[9px] font-sans font-bold text-neutral-550 uppercase tracking-wider">Dark container</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Incorrect Usage Examples */}
              <div className="space-y-4 pt-6 border-t border-neutral-100 dark:border-neutral-900/60">
                <span className="font-sans text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider block">Incorrect Logo Usage (PROHIBITED)</span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  
                  {/* Error 1 */}
                  <div className="p-4 rounded-xl bg-red-50/10 border border-red-200/20 text-center space-y-2 select-none">
                    <div className="font-serif text-base font-black text-neutral-900 dark:text-white line-through opacity-60">
                      chaptr
                    </div>
                    <span className="text-[9px] font-sans font-bold text-red-500 uppercase tracking-wider">Missing Period</span>
                  </div>

                  {/* Error 2 */}
                  <div className="p-4 rounded-xl bg-red-50/10 border border-red-200/20 text-center space-y-2 select-none">
                    <div className="font-serif text-base font-black text-[#2B543A] line-through opacity-60">
                      chaptr.
                    </div>
                    <span className="text-[9px] font-sans font-bold text-red-500 uppercase tracking-wider">All-Green text</span>
                  </div>

                  {/* Error 3 */}
                  <div className="p-4 rounded-xl bg-red-50/10 border border-red-200/20 text-center space-y-2 select-none flex flex-col items-center justify-center">
                    <div className="flex items-center space-x-1 line-through opacity-60">
                      <svg className="w-4 h-4 text-neutral-450" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253" />
                      </svg>
                      <span className="font-serif text-xs font-black">chaptr.</span>
                    </div>
                    <span className="text-[9px] font-sans font-bold text-red-500 uppercase tracking-wider mt-1.5">Book Icon Logo</span>
                  </div>

                  {/* Error 4 */}
                  <div className="p-4 rounded-xl bg-red-50/10 border border-red-200/20 text-center space-y-2 select-none">
                    <div className="font-sans text-base font-black tracking-tight text-neutral-900 dark:text-white line-through opacity-60">
                      chaptr.
                    </div>
                    <span className="text-[9px] font-sans font-bold text-red-500 uppercase tracking-wider">Sans font wordmark</span>
                  </div>

                </div>
              </div>

            </Card>
          </section>

          {/* Section: Buttons & Badges */}
          <section id="buttons" className="space-y-6 scroll-mt-24">
            <SectionHeader title="6. Buttons & Badges" />
            <Card variant="translucent" className="p-6 sm:p-8 space-y-8">
              
              {/* Buttons */}
              <div className="space-y-3">
                <span className="font-sans text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider block">Button Variants</span>
                <div className="flex flex-wrap gap-4">
                  <Button variant="primary">Primary Button</Button>
                  <Button variant="secondary">Secondary Button</Button>
                  <Button variant="outline">Outline Button</Button>
                  <Button variant="ghost">Ghost Button</Button>
                </div>
              </div>

              {/* Badges */}
              <div className="space-y-3 pt-6 border-t border-neutral-100 dark:border-neutral-900/60">
                <span className="font-sans text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider block">Badge Colors</span>
                <div className="flex flex-wrap gap-3">
                  <Badge variant="primary">BETA</Badge>
                  <Badge variant="secondary">Favorites</Badge>
                  <Badge variant="success">Visible</Badge>
                  <Badge variant="neutral">Draft</Badge>
                </div>
              </div>

              {/* Avatars */}
              <div className="space-y-3 pt-6 border-t border-neutral-100 dark:border-neutral-900/60">
                <span className="font-sans text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider block">Avatar Sizing & Fallbacks</span>
                <div className="flex items-center gap-6">
                  <Avatar name="Bert Kreischer" size="sm" />
                  <Avatar name="Bert Kreischer" size="md" />
                  <Avatar name="Bert Kreischer" size="lg" />
                  <Avatar src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop" name="Bert Kreischer" size="lg" />
                </div>
              </div>

            </Card>
          </section>

          {/* Section: Inputs & Fields */}
          <section id="inputs" className="space-y-6 scroll-mt-24">
            <SectionHeader title="7. Inputs & Fields" />
            <Card variant="translucent" className="p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <TextField
                  label="Book Title"
                  required
                  placeholder="e.g. Can't Hurt Me"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                />
                <Select
                  label="Collection"
                  value={selectVal}
                  onChange={(e) => setSelectVal(e.target.value)}
                  options={[
                    { value: "Favorites", label: "Favorites" },
                    { value: "Currently Reading", label: "Currently Reading" },
                    { value: "Business", label: "Business" },
                  ]}
                />
                <div className="sm:col-span-2">
                  <TextArea
                    label="Recommendation quote"
                    rows={3}
                    placeholder="Describe why you recommend this book..."
                  />
                </div>
              </div>
            </Card>
          </section>

          {/* Section: Cards & Headers */}
          <section id="cards" className="space-y-6 scroll-mt-24">
            <SectionHeader title="8. Cards & Section Headers" />
            <Card variant="translucent" className="p-6 sm:p-8 space-y-8">
              
              {/* Divider */}
              <div className="space-y-3">
                <span className="font-sans text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider block">Divider Component</span>
                <Divider />
              </div>

              {/* Section Header */}
              <div className="space-y-3 pt-6 border-t border-neutral-100 dark:border-neutral-900/60">
                <span className="font-sans text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider block">Section Header</span>
                <SectionHeader
                  title="Favorites"
                  count={5}
                  action={
                    <a href="#" className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#2B543A] dark:text-brand-green flex items-center space-x-1">
                      <span>View all</span>
                      <Icon name="arrow-right" className="w-3 h-3" />
                    </a>
                  }
                />
              </div>

            </Card>
          </section>

          {/* Section: Skeletons & Empty States */}
          <section id="skeletons" className="space-y-6 scroll-mt-24">
            <SectionHeader title="9. Skeletons & Empty States" />
            <div className="space-y-6">
              
              {/* Skeletons */}
              <Card variant="translucent" className="p-6 sm:p-8 space-y-4">
                <span className="font-sans text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider block">Pulse Skeletons</span>
                <div className="space-y-3 w-full">
                  <Skeleton variant="text" />
                  <Skeleton variant="text" className="w-1/2" />
                  <Skeleton variant="rectangular" className="h-10" />
                </div>
              </Card>

              {/* Empty States */}
              <EmptyState
                title="Your bookshelf is empty"
                description="Go to the admin dashboard to add your first book recommendation."
                action={
                  <Button variant="primary">
                    Add book recommendation
                  </Button>
                }
              />
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}
