import type { Metadata } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const geistSans = Plus_Jakarta_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "crafvio.ai";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const title = "Crafvio — AI Image, Video & Audio Tools in One Workspace";
  const description =
    "Crafvio is an AI creative toolkit for background removal, upscaling, enhancement, image generation, text-to-video, subtitles, and audio cleanup — with clear credit pricing and no software to install.";

  return {
    metadataBase: new URL(origin),
    title: {
      default: title,
      template: "%s · Crafvio",
    },
    description,
    keywords: [
      "AI image tools",
      "background remover",
      "image upscaler",
      "AI image generator",
      "text to video",
      "video background remover",
      "AI audio cleanup",
      "speech to text",
      "Crafvio",
    ],
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
    },
    alternates: {
      canonical: "/",
    },
    openGraph: {
      title,
      description,
      type: "website",
      siteName: "Crafvio",
      images: [
        {
          url: `${origin}/og.png`,
          width: 1536,
          height: 1024,
          alt: "Crafvio AI toolkit for image, video, and audio workflows",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${origin}/og.png`],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var k="crafvio_theme";var t=localStorage.getItem(k);if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}var r=document.documentElement;r.classList.toggle("dark",t==="dark");r.style.colorScheme=t;r.dataset.theme=t;}catch(e){}})();`,
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} bg-background text-foreground`}>
        {children}
      </body>
    </html>
  );
}
