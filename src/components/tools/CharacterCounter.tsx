"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Textarea } from "@/components/ui/Textarea";

const PLATFORM_LIMITS = [
  { name: "Twitter / X", limit: 280, color: "bg-sky-500" },
  { name: "Instagram Caption", limit: 2200, color: "bg-pink-500" },
  { name: "Instagram Bio", limit: 150, color: "bg-purple-500" },
  { name: "LinkedIn Post", limit: 3000, color: "bg-blue-600" },
  { name: "Facebook Post", limit: 63206, color: "bg-blue-500" },
  { name: "TikTok Caption", limit: 2200, color: "bg-gray-900" },
  { name: "YouTube Title", limit: 100, color: "bg-red-500" },
  { name: "YouTube Description", limit: 5000, color: "bg-red-400" },
];

export function CharacterCounter() {
  const [text, setText] = useState("");

  const charCount = text.length;
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const lineCount = text ? text.split("\n").length : 0;

  return (
    <div className="space-y-6">
      <Card>
        <Textarea
          label="Enter your text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste your text here..."
          className="min-h-[200px]"
        />
        <div className="mt-4 grid grid-cols-3 gap-4">
          <div className="rounded-xl bg-secondary p-4 text-center">
            <p className="text-2xl font-bold text-foreground">{charCount}</p>
            <p className="text-xs text-muted-foreground">Characters</p>
          </div>
          <div className="rounded-xl bg-secondary p-4 text-center">
            <p className="text-2xl font-bold text-foreground">{wordCount}</p>
            <p className="text-xs text-muted-foreground">Words</p>
          </div>
          <div className="rounded-xl bg-secondary p-4 text-center">
            <p className="text-2xl font-bold text-foreground">{lineCount}</p>
            <p className="text-xs text-muted-foreground">Lines</p>
          </div>
        </div>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2">
        {PLATFORM_LIMITS.map((platform) => {
          const remaining = platform.limit - charCount;
          const percentage = Math.min((charCount / platform.limit) * 100, 100);
          const isOver = remaining < 0;

          return (
            <Card key={platform.name} className="!p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">
                  {platform.name}
                </span>
                <span
                  className={`text-sm font-semibold ${isOver ? "text-red-500" : "text-muted-foreground"}`}
                >
                  {remaining >= 0 ? remaining : `+${Math.abs(remaining)}`} /{" "}
                  {platform.limit}
                </span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary">
                <div
                  className={`h-full rounded-full transition-all ${isOver ? "bg-red-500" : platform.color}`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
