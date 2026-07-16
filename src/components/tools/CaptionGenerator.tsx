"use client";

import { useState } from "react";
import { Copy, Check, RefreshCw } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";

const TEMPLATES: Record<string, Record<string, string[]>> = {
  instagram: {
    casual: [
      "Living my best life ✨ {topic} vibes only!",
      "Not gonna lie, {topic} hits different 🔥",
      "POV: you're obsessed with {topic} 😍",
      "Main character energy with this {topic} moment 💫",
      "Tell me you love {topic} without telling me 👀",
    ],
    professional: [
      "Excited to share my latest work on {topic}. Every project is a new opportunity to grow and create something meaningful.",
      "Behind the scenes of {topic} — dedication, passion, and attention to detail make all the difference.",
      "Grateful for the journey in {topic}. Here's to pushing boundaries and creating impact.",
    ],
    inspirational: [
      "Your {topic} journey starts with a single step. Keep going! 💪",
      "Dream big, work hard, stay focused on {topic}. The results will follow.",
      "Every expert in {topic} was once a beginner. Never stop learning.",
    ],
    funny: [
      "Me trying to explain {topic} to my friends: 🤯",
      "My {topic} skills are 10% talent and 90% Google searches 😂",
      "Plot twist: {topic} is actually harder than it looks 🎭",
    ],
  },
  twitter: {
    casual: [
      "Hot take on {topic}: it's actually amazing and here's why 🧵",
      "Just discovered something cool about {topic}. Mind = blown 🤯",
      "Unpopular opinion: {topic} deserves more hype",
    ],
    professional: [
      "Key insights from working on {topic}:\n\n1. Start with the fundamentals\n2. Iterate quickly\n3. Listen to feedback\n\nWhat's your approach?",
      "Thread on {topic} 🧵\n\nAfter years in this space, here's what I've learned...",
    ],
    inspirational: [
      "Reminder: progress in {topic} > perfection. Keep shipping.",
      "The best time to start with {topic} was yesterday. The second best time is now.",
    ],
    funny: [
      "My relationship with {topic} is complicated 😅",
      "Day 847 of pretending I know everything about {topic}",
    ],
  },
  linkedin: {
    professional: [
      "I'm thrilled to announce my latest project in {topic}.\n\nThis journey has taught me invaluable lessons about leadership, innovation, and perseverance.\n\nKey takeaways:\n→ Embrace challenges\n→ Collaborate openly\n→ Never stop learning\n\nWhat has your experience with {topic} taught you?",
      "Reflecting on my {topic} journey this week.\n\nThe biggest lesson? Success isn't about having all the answers — it's about asking the right questions.\n\nGrateful for every mentor and colleague who pushed me forward.",
    ],
    inspirational: [
      "Success in {topic} isn't linear. It's built on consistency, resilience, and a willingness to adapt.\n\nKeep showing up. Your breakthrough is closer than you think.",
    ],
    casual: [
      "Real talk about {topic}: it's challenging, rewarding, and constantly evolving. Loving every minute of it!",
    ],
    funny: [
      "LinkedIn: I am thrilled to announce my passion for {topic}.\n\nAlso me: Googling 'how to {topic}' for the 47th time this week.",
    ],
  },
  facebook: {
    casual: [
      "Had an amazing day exploring {topic}! Who else is into this? 🙌",
      "Sharing some thoughts on {topic} — would love to hear your opinions!",
    ],
    inspirational: [
      "Never underestimate the power of {topic} to change your perspective and open new doors.",
    ],
    professional: [
      "Excited to connect with others passionate about {topic}. Let's collaborate and create something great together!",
    ],
    funny: [
      "My friends: 'You need to stop talking about {topic}'\n\nMe: *posts about {topic}*",
    ],
  },
};

export function CaptionGenerator() {
  const [topic, setTopic] = useState("");
  const [platform, setPlatform] = useState("instagram");
  const [tone, setTone] = useState("casual");
  const [captions, setCaptions] = useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const generate = () => {
    if (!topic.trim()) return;

    const templates =
      TEMPLATES[platform]?.[tone] || TEMPLATES.instagram.casual;
    const results = templates.map((t) =>
      t.replace(/\{topic\}/g, topic.trim())
    );
    setCaptions(results);
  };

  const copyCaption = async (caption: string, index: number) => {
    await navigator.clipboard.writeText(caption);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-6">
      <Card>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Input
            label="Topic / Subject"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. morning coffee, travel, fitness"
          />
          <Select
            label="Platform"
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            options={[
              { value: "instagram", label: "Instagram" },
              { value: "twitter", label: "Twitter / X" },
              { value: "linkedin", label: "LinkedIn" },
              { value: "facebook", label: "Facebook" },
            ]}
          />
          <Select
            label="Tone"
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            options={[
              { value: "casual", label: "Casual" },
              { value: "professional", label: "Professional" },
              { value: "inspirational", label: "Inspirational" },
              { value: "funny", label: "Funny" },
            ]}
          />
          <div className="flex items-end">
            <Button onClick={generate} className="w-full" disabled={!topic.trim()}>
              <RefreshCw className="h-4 w-4" />
              Generate Captions
            </Button>
          </div>
        </div>
      </Card>

      {captions.length > 0 && (
        <div className="space-y-4">
          {captions.map((caption, i) => (
            <Card key={i}>
              <div className="flex items-start justify-between gap-4">
                <p className="flex-1 whitespace-pre-wrap text-sm leading-relaxed text-foreground">
                  {caption}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => copyCaption(caption, i)}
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
