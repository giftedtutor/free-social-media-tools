"use client";

import { useState } from "react";
import { Copy, Check, RefreshCw } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";

const HASHTAG_DB: Record<string, string[]> = {
  general: [
    "#love", "#instagood", "#photooftheday", "#beautiful", "#happy",
    "#cute", "#follow", "#tbt", "#like4like", "#followme",
  ],
  fitness: [
    "#fitness", "#gym", "#workout", "#fit", "#motivation",
    "#bodybuilding", "#training", "#health", "#fitfam", "#muscle",
    "#exercise", "#weightloss", "#healthy", "#lifestyle", "#fitnessmotivation",
  ],
  food: [
    "#food", "#foodie", "#foodporn", "#yummy", "#delicious",
    "#instafood", "#foodphotography", "#homemade", "#cooking", "#recipe",
    "#foodstagram", "#tasty", "#dinner", "#lunch", "#breakfast",
  ],
  travel: [
    "#travel", "#wanderlust", "#travelgram", "#instatravel", "#adventure",
    "#explore", "#vacation", "#travelphotography", "#nature", "#trip",
    "#holiday", "#tourism", "#travelblogger", "#beautifuldestinations", "#passport",
  ],
  business: [
    "#business", "#entrepreneur", "#success", "#marketing", "#startup",
    "#money", "#motivation", "#hustle", "#goals", "#leadership",
    "#smallbusiness", "#branding", "#digitalmarketing", "#growth", "#mindset",
  ],
  fashion: [
    "#fashion", "#style", "#ootd", "#fashionblogger", "#streetstyle",
    "#outfit", "#stylish", "#fashionista", "#model", "#beauty",
    "#shopping", "#trendy", "#design", "#luxury", "#accessories",
  ],
  tech: [
    "#tech", "#technology", "#coding", "#programming", "#developer",
    "#software", "#ai", "#innovation", "#digital", "#startup",
    "#webdev", "#javascript", "#python", "#datascience", "#cybersecurity",
  ],
  photography: [
    "#photography", "#photo", "#photographer", "#photooftheday", "#nature",
    "#art", "#picoftheday", "#portrait", "#landscape", "#canon",
    "#nikon", "#streetphotography", "#blackandwhite", "#macro", "#sunset",
  ],
};

export function HashtagGenerator() {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("general");
  const [count, setCount] = useState(15);
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const generate = () => {
    const base = HASHTAG_DB[category] || HASHTAG_DB.general;
    const custom = keyword
      .split(/[\s,]+/)
      .filter(Boolean)
      .map((w) => `#${w.toLowerCase().replace(/[^a-z0-9]/g, "")}`);

    const combined = [...new Set([...custom, ...base])];
    const shuffled = combined.sort(() => Math.random() - 0.5);
    setHashtags(shuffled.slice(0, count));
  };

  const copyAll = async () => {
    await navigator.clipboard.writeText(hashtags.join(" "));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <Card>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Input
            label="Keywords (optional)"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="e.g. summer, beach, sunset"
          />
          <Select
            label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={Object.keys(HASHTAG_DB).map((k) => ({
              value: k,
              label: k.charAt(0).toUpperCase() + k.slice(1),
            }))}
          />
          <Select
            label="Number of Hashtags"
            value={String(count)}
            onChange={(e) => setCount(Number(e.target.value))}
            options={[5, 10, 15, 20, 30].map((n) => ({
              value: String(n),
              label: String(n),
            }))}
          />
          <div className="flex items-end">
            <Button onClick={generate} className="w-full">
              <RefreshCw className="h-4 w-4" />
              Generate Hashtags
            </Button>
          </div>
        </div>
      </Card>

      {hashtags.length > 0 && (
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Generated Hashtags</h2>
            <Button variant="outline" size="sm" onClick={copyAll}>
              {copied ? (
                <Check className="h-4 w-4 text-green-500" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              {copied ? "Copied!" : "Copy All"}
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {hashtags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary"
              >
                {tag}
              </span>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
