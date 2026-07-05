import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { ChaptrProvider } from "@/context/ChaptrContext";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "chaptr — Share the books that shaped you",
  description: "Create a beautiful reading page in minutes. Your recommendations. Your voice. All in one place.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })()
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col text-neutral-800 dark:text-neutral-100 bg-bg-light dark:bg-bg-dark transition-colors duration-300">
        <ChaptrProvider>
          {children}
        </ChaptrProvider>
      </body>
    </html>
  );
}
