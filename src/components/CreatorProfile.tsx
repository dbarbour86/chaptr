import React from "react";
import Avatar from "@/components/ui/Avatar";
import Icon from "@/components/ui/Icon";

interface CreatorProfileProps {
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
  className?: string;
}

export default function CreatorProfile({
  name,
  bio,
  description,
  avatarUrl,
  socials,
  className = "",
}: CreatorProfileProps) {
  return (
    <div className={`w-full max-w-2xl mx-auto px-4 sm:px-0 ${className} animate-fade-in`}>
      <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-6 sm:gap-8">
        
        {/* Avatar */}
        <Avatar src={avatarUrl} name={name} size="lg" />

        {/* Info Column */}
        <div className="flex-grow space-y-3 sm:space-y-4">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white leading-tight">
              {name}
            </h1>
            <p className="font-sans text-xs sm:text-sm font-semibold text-neutral-500 dark:text-neutral-450 mt-1 sm:mt-1.5 uppercase tracking-wider">
              {bio}
            </p>
          </div>
          
          <p className="font-sans text-sm text-neutral-600 dark:text-neutral-350 leading-relaxed max-w-lg">
            {description}
          </p>

          {/* Social Icons row */}
          <div className="flex items-center justify-center sm:justify-start gap-4 text-neutral-600 dark:text-neutral-450 select-none">
            {/* Instagram */}
            {socials.instagram && (
              <a
                href={socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1 rounded-md hover:text-[#E1306C] transition-colors"
                title="Instagram"
              >
                <Icon name="instagram" className="w-[18px] h-[18px]" />
              </a>
            )}

            {/* Twitter */}
            {socials.twitter && (
              <a
                href={socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1 rounded-md hover:text-black dark:hover:text-white transition-colors"
                title="X (Twitter)"
              >
                <Icon name="twitter" className="w-[17px] h-[17px]" />
              </a>
            )}

            {/* YouTube */}
            {socials.youtube && (
              <a
                href={socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1 rounded-md hover:text-[#FF0000] transition-colors"
                title="YouTube"
              >
                <Icon name="youtube" className="w-[19px] h-[19px]" />
              </a>
            )}

            {/* GitHub */}
            {socials.github && (
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1 rounded-md hover:text-neutral-900 dark:hover:text-white transition-colors"
                title="GitHub"
              >
                <Icon name="github" className="w-[18px] h-[18px]" />
              </a>
            )}

            {/* LinkedIn */}
            {socials.linkedin && (
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1 rounded-md hover:text-[#0077B5] transition-colors"
                title="LinkedIn"
              >
                <Icon name="linkedin" className="w-[18px] h-[18px]" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
