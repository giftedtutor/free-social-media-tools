# CS Free Social Media Tools

A professional Next.js web application offering free social media tools for content creators.

## Features

- **Thumbnail Maker** - Design custom thumbnails for YouTube, Instagram, and more
- **Hashtag Generator** - Generate relevant hashtags by category
- **Caption Generator** - Create engaging captions for any platform
- **Bio Generator** - Craft compelling profile bios
- **YouTube Thumbnail Downloader** - Download video thumbnails in multiple resolutions
- **Instagram Photo Downloader** - Save public Instagram images
- **Video Downloader** - Download videos where legally permitted
- **Character Counter** - Count characters with platform-specific limits
- **Text Formatter** - Unicode text styling for social media

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

Create a `.env.local` file:

```
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX
```

## Google AdSense Setup

1. Replace `ca-pub-XXXXXXXXXXXXXXXX` in `public/ads.txt` with your AdSense publisher ID
2. Set `NEXT_PUBLIC_ADSENSE_CLIENT_ID` in your environment variables
3. Update the meta tag in `src/app/layout.tsx`
4. Ensure Privacy Policy, Terms, and Cookie Policy pages are accessible

## SEO

- Full Open Graph and Twitter Card meta tags
- JSON-LD structured data (WebSite, Organization, WebApplication)
- Automatic sitemap.xml and robots.txt generation
- Canonical URLs on all pages

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS 4
- Lucide React icons

## Contact

thecodesplitters@gmail.com
