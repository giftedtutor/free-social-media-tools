"use client";

import { useState } from "react";
import { Copy, Check, RefreshCw } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";

const BIO_TEMPLATES: Record<string, Record<string, (p: BioParams) => string[]>> = {
  instagram: {
    creator: (p) => [
      `${p.emoji} ${p.name} | ${p.niche}\n✨ ${p.tagline}\n📍 ${p.location}\n🔗 ${p.link}`,
      `${p.name} ✦ ${p.niche} creator\n${p.tagline}\n↓ ${p.cta}`,
      `Creating magic in ${p.niche} ${p.emoji}\n${p.name} | ${p.location}\n${p.tagline}`,
    ],
    business: (p) => [
      `${p.name} | ${p.niche}\n${p.tagline}\n📧 ${p.link}\n📍 ${p.location}`,
      `Official ${p.name} ${p.emoji}\n${p.tagline}\nShop ↓ ${p.link}`,
      `${p.niche} experts since day one\n${p.name}\n${p.tagline} | ${p.location}`,
    ],
    personal: (p) => [
      `${p.name} ${p.emoji}\n${p.tagline}\n${p.location} 📍\n${p.niche} enthusiast`,
      `Just a ${p.niche} lover ${p.emoji}\n${p.name}\n${p.tagline}`,
    ],
  },
  tiktok: {
    creator: (p) => [
      `${p.niche} content ${p.emoji}\n${p.tagline}\n${p.name}`,
      `${p.name} | ${p.niche}\n${p.tagline} ${p.emoji}`,
      `Making ${p.niche} fun ${p.emoji}\n${p.name} | ${p.location}`,
    ],
    business: (p) => [
      `${p.name} ${p.emoji}\n${p.niche} | ${p.tagline}`,
      `Official ${p.name}\n${p.tagline} ${p.emoji}`,
    ],
    personal: (p) => [
      `${p.name} ${p.emoji}\n${p.tagline}`,
      `${p.niche} vibes only ${p.emoji}\n${p.name}`,
    ],
  },
  twitter: {
    creator: (p) => [
      `${p.name} | ${p.niche} ${p.emoji}\n${p.tagline}\n${p.link}`,
      `Building in ${p.niche} ${p.emoji}\n${p.name} · ${p.location}`,
    ],
    business: (p) => [
      `${p.name} — ${p.tagline}\n${p.niche} | ${p.link}`,
    ],
    personal: (p) => [
      `${p.name} ${p.emoji}\n${p.tagline}\n${p.niche} · ${p.location}`,
    ],
  },
  linkedin: {
    creator: (p) => [
      `${p.name} | ${p.niche}\n${p.tagline}\n${p.location} | Open to connect`,
      `${p.niche} professional ${p.emoji}\n${p.name}\n${p.tagline}`,
    ],
    business: (p) => [
      `${p.name} | ${p.tagline}\n${p.niche} | ${p.location}\n${p.link}`,
    ],
    personal: (p) => [
      `${p.name}\n${p.niche} | ${p.tagline}\n${p.location}`,
    ],
  },
  youtube: {
    creator: (p) => [
      `${p.name} ${p.emoji}\n${p.tagline}\nNew ${p.niche} videos weekly!\n${p.link}`,
      `Welcome to ${p.name}! ${p.emoji}\n${p.niche} content\n${p.tagline}`,
    ],
    business: (p) => [
      `${p.name} — Official Channel ${p.emoji}\n${p.tagline}\n${p.link}`,
    ],
    personal: (p) => [
      `${p.name} ${p.emoji}\n${p.niche} | ${p.tagline}`,
    ],
  },
};

interface BioParams {
  name: string;
  niche: string;
  tagline: string;
  location: string;
  link: string;
  emoji: string;
  cta: string;
}

export function BioGenerator() {
  const [name, setName] = useState("");
  const [niche, setNiche] = useState("");
  const [tagline, setTagline] = useState("");
  const [location, setLocation] = useState("");
  const [link, setLink] = useState("");
  const [platform, setPlatform] = useState("instagram");
  const [style, setStyle] = useState("creator");
  const [bios, setBios] = useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const generate = () => {
    if (!name.trim() || !niche.trim()) return;

    const params: BioParams = {
      name: name.trim(),
      niche: niche.trim(),
      tagline: tagline.trim() || `Passionate about ${niche.trim()}`,
      location: location.trim() || "Worldwide",
      link: link.trim() || "link in bio",
      emoji: "✨",
      cta: "Tap the link",
    };

    const generator =
      BIO_TEMPLATES[platform]?.[style] ||
      BIO_TEMPLATES.instagram.creator;
    setBios(generator(params));
  };

  const copyBio = async (bio: string, index: number) => {
    await navigator.clipboard.writeText(bio);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-6">
      <Card>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Input
            label="Name / Brand"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name or brand"
          />
          <Input
            label="Niche / Industry"
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            placeholder="e.g. Photography, Fitness"
          />
          <Input
            label="Tagline"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            placeholder="Short description about you"
          />
          <Input
            label="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="City, Country"
          />
          <Input
            label="Link / CTA"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="yourwebsite.com"
          />
          <Select
            label="Platform"
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            options={[
              { value: "instagram", label: "Instagram" },
              { value: "tiktok", label: "TikTok" },
              { value: "twitter", label: "Twitter / X" },
              { value: "linkedin", label: "LinkedIn" },
              { value: "youtube", label: "YouTube" },
            ]}
          />
          <Select
            label="Style"
            value={style}
            onChange={(e) => setStyle(e.target.value)}
            options={[
              { value: "creator", label: "Creator" },
              { value: "business", label: "Business" },
              { value: "personal", label: "Personal" },
            ]}
          />
          <div className="flex items-end sm:col-span-2">
            <Button
              onClick={generate}
              className="w-full"
              disabled={!name.trim() || !niche.trim()}
            >
              <RefreshCw className="h-4 w-4" />
              Generate Bios
            </Button>
          </div>
        </div>
      </Card>

      {bios.length > 0 && (
        <div className="space-y-4">
          {bios.map((bio, i) => (
            <Card key={i}>
              <div className="flex items-start justify-between gap-4">
                <p className="flex-1 whitespace-pre-wrap font-mono text-sm leading-relaxed text-foreground">
                  {bio}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyBio(bio, i)}
                  className="shrink-0"
                >
                  {copiedIndex === i ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
