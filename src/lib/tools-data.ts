export interface Tool {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  longDescription: string;
  icon: string;
  category: "create" | "download" | "generate";
  keywords: string[];
}

export const tools: Tool[] = [
  {
    slug: "thumbnail-maker",
    name: "Thumbnail Maker",
    shortName: "Thumbnails",
    description:
      "Design eye-catching YouTube and social media thumbnails with custom text, images, background removal, and layouts.",
    longDescription:
      "Create professional thumbnails for YouTube, Instagram, TikTok, and more. Upload background and overlay images, remove backgrounds with AI, customize dimensions, colors, text, and fonts — then download instantly as PNG.",
    icon: "ImagePlus",
    category: "create",
    keywords: [
      "thumbnail maker",
      "youtube thumbnail creator",
      "social media thumbnail",
      "thumbnail design tool",
    ],
  },
  {
    slug: "hashtag-generator",
    name: "Hashtag Generator",
    shortName: "Hashtags",
    description:
      "Generate relevant, trending hashtags for Instagram, TikTok, Twitter, and LinkedIn posts.",
    longDescription:
      "Enter your topic or niche and get a curated list of popular and niche-specific hashtags to maximize your reach and engagement across social platforms.",
    icon: "Hash",
    category: "generate",
    keywords: [
      "hashtag generator",
      "instagram hashtags",
      "tiktok hashtags",
      "hashtag finder",
    ],
  },
  {
    slug: "caption-generator",
    name: "Caption Generator",
    shortName: "Captions",
    description:
      "Craft engaging captions for Instagram, Facebook, LinkedIn, and Twitter in seconds.",
    longDescription:
      "Generate creative, professional, or casual captions tailored to your content type, platform, and tone. Copy and paste directly to your posts.",
    icon: "MessageSquareText",
    category: "generate",
    keywords: [
      "caption generator",
      "instagram caption",
      "social media caption",
      "post caption ideas",
    ],
  },
  {
    slug: "bio-generator",
    name: "Bio Generator",
    shortName: "Bios",
    description:
      "Create compelling profile bios for Instagram, TikTok, Twitter, LinkedIn, and YouTube.",
    longDescription:
      "Build the perfect social media bio with our generator. Choose your platform, style, and keywords to get multiple bio options you can customize and use instantly.",
    icon: "UserRound",
    category: "generate",
    keywords: [
      "bio generator",
      "instagram bio",
      "tiktok bio",
      "profile bio ideas",
    ],
  },
  {
    slug: "youtube-thumbnail-downloader",
    name: "YouTube Thumbnail Downloader",
    shortName: "YT Thumbnails",
    description:
      "Download high-quality YouTube video thumbnails in HD, SD, and max resolution.",
    longDescription:
      "Paste any YouTube video URL and instantly preview and download thumbnails in multiple resolutions including maxresdefault, hqdefault, and more.",
    icon: "Youtube",
    category: "download",
    keywords: [
      "youtube thumbnail downloader",
      "download youtube thumbnail",
      "youtube thumbnail extractor",
    ],
  },
  {
    slug: "instagram-photo-downloader",
    name: "Instagram Photo Downloader",
    shortName: "IG Photos",
    description:
      "Save Instagram photos and images from public posts for personal reference.",
    longDescription:
      "Enter a public Instagram post URL to preview and download images. Only works with publicly accessible content you have rights to use.",
    icon: "Instagram",
    category: "download",
    keywords: [
      "instagram photo downloader",
      "download instagram image",
      "instagram image saver",
    ],
  },
  {
    slug: "video-downloader",
    name: "Video Downloader",
    shortName: "Videos",
    description:
      "Download videos from YouTube, TikTok, Instagram, Facebook, X, Reddit, Vimeo, and more — where legally permitted.",
    longDescription:
      "Paste a public video link from YouTube, TikTok, Instagram, Facebook, X (Twitter), Reddit, Vimeo, Pinterest, SoundCloud, Twitch, and more. Choose from multiple quality options and download instantly.",
    icon: "Download",
    category: "download",
    keywords: [
      "video downloader",
      "social media video download",
      "online video saver",
    ],
  },
  {
    slug: "character-counter",
    name: "Character Counter",
    shortName: "Counter",
    description:
      "Count characters, words, and lines for Twitter, Instagram, and LinkedIn limits.",
    longDescription:
      "Real-time character and word counter with platform-specific limits for Twitter/X, Instagram captions, LinkedIn posts, and more.",
    icon: "Type",
    category: "create",
    keywords: [
      "character counter",
      "twitter character count",
      "instagram caption limit",
    ],
  },
  {
    slug: "text-formatter",
    name: "Text Formatter",
    shortName: "Formatter",
    description:
      "Format text with bold, italic, strikethrough for Instagram, Discord, and social bios.",
    longDescription:
      "Convert plain text to Unicode styled text — bold, italic, monospace, and more — compatible with Instagram bios, Discord, and social media profiles.",
    icon: "AlignLeft",
    category: "create",
    keywords: [
      "text formatter",
      "instagram bold text",
      "unicode text generator",
      "fancy text",
    ],
  },
];

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug);
}
