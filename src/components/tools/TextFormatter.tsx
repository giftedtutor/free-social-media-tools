"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Textarea";

function transformLetter(
  char: string,
  upperBase: number,
  lowerBase: number,
  digitBase?: number
): string {
  const code = char.charCodeAt(0);
  if (code >= 0x41 && code <= 0x5a) {
    return String.fromCodePoint(upperBase + (code - 0x41));
  }
  if (code >= 0x61 && code <= 0x7a) {
    return String.fromCodePoint(lowerBase + (code - 0x61));
  }
  if (digitBase !== undefined && code >= 0x30 && code <= 0x39) {
    return String.fromCodePoint(digitBase + (code - 0x30));
  }
  return char;
}

const STYLE_MAP: Record<string, (char: string) => string> = {
  bold: (c) => transformLetter(c, 0x1d400, 0x1d41a, 0x1d7ce),
  italic: (c) => transformLetter(c, 0x1d434, 0x1d44e),
  boldItalic: (c) => transformLetter(c, 0x1d468, 0x1d482),
  monospace: (c) => {
    if (c >= "A" && c <= "Z") {
      return String.fromCodePoint(0x1d670 + (c.charCodeAt(0) - 0x41));
    }
    if (c >= "a" && c <= "z") {
      return String.fromCodePoint(0x1d68a + (c.charCodeAt(0) - 0x61));
    }
    if (c >= "0" && c <= "9") {
      return String.fromCodePoint(0x1d7f6 + (c.charCodeAt(0) - 0x30));
    }
    return c;
  },
  strikethrough: (c) => (c === "\n" ? c : c + "\u0336"),
  underline: (c) => (c === "\n" ? c : c + "\u0332"),
  smallCaps: (c) => {
    const map: Record<string, string> = {
      a: "ᴀ", b: "ʙ", c: "ᴄ", d: "ᴅ", e: "ᴇ", f: "ғ", g: "ɢ", h: "ʜ",
      i: "ɪ", j: "ᴊ", k: "ᴋ", l: "ʟ", m: "ᴍ", n: "ɴ", o: "ᴏ", p: "ᴘ",
      q: "ǫ", r: "ʀ", s: "s", t: "ᴛ", u: "ᴜ", v: "ᴠ", w: "ᴡ", x: "x",
      y: "ʏ", z: "ᴢ",
    };
    return map[c.toLowerCase()] || c;
  },
  doubleStruck: (c) => transformLetter(c, 0x1d538, 0x1d552, 0x1d7d8),
  script: (c) => transformLetter(c, 0x1d49c, 0x1d4b6),
  fraktur: (c) => transformLetter(c, 0x1d504, 0x1d51e),
};

function transformText(text: string, style: string): string {
  const transformer = STYLE_MAP[style];
  if (!transformer) return text;
  return [...text].map((c) => transformer(c)).join("");
}

const STYLES = [
  { key: "bold", label: "Bold", example: "𝐁𝐨𝐥𝐝 𝐓𝐞𝐱𝐭" },
  { key: "italic", label: "Italic", example: "𝐼𝑡𝑎𝑙𝑖𝑐 𝑇𝑒𝑥𝑡" },
  { key: "boldItalic", label: "Bold Italic", example: "𝑩𝒐𝒍𝒅 𝑰𝒕𝒂𝒍𝒊𝒄" },
  { key: "monospace", label: "Monospace", example: "𝙼𝚘𝚗𝚘𝚜𝚙𝚊𝚌𝚎" },
  { key: "doubleStruck", label: "Double Struck", example: "𝔻𝕠𝕦𝕓𝕝𝕖" },
  { key: "script", label: "Script", example: "𝒮𝒸𝓇𝒾𝓅𝓉" },
  { key: "fraktur", label: "Fraktur", example: "𝔉𝔯𝔞𝔨𝔱𝔲𝔯" },
  { key: "strikethrough", label: "Strikethrough", example: "S̶t̶r̶i̶k̶e̶" },
  { key: "underline", label: "Underline", example: "U̲n̲d̲e̲r̲" },
  { key: "smallCaps", label: "Small Caps", example: "ꜱᴍᴀʟʟ ᴄᴀᴘꜱ" },
];

export function TextFormatter() {
  const [text, setText] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyText = async (formatted: string, key: string) => {
    await navigator.clipboard.writeText(formatted);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="space-y-6">
      <Card>
        <Textarea
          label="Enter text to format"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your text here..."
          className="min-h-[120px]"
        />
        <p className="mt-2 text-xs text-muted-foreground">
          Converts letters to Unicode styled text for Instagram bios, Twitter,
          Discord, and more. Works best with plain English letters.
        </p>
      </Card>

      {text && (
        <div className="grid gap-3 sm:grid-cols-2">
          {STYLES.map((style) => {
            const formatted = transformText(text, style.key);
            return (
              <Card key={style.key} className="!p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-muted-foreground">
                    {style.label}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyText(formatted, style.key)}
                  >
                    {copiedKey === style.key ? (
                      <Check className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>
                <p
                  className="uni-text mt-2 break-all text-lg text-foreground"
                  style={{ fontFamily: "var(--font-noto-math), 'Segoe UI Symbol', sans-serif" }}
                >
                  {formatted}
                </p>
              </Card>
            );
          })}
        </div>
      )}

      {!text && (
        <Card>
          <p className="mb-4 text-sm text-muted-foreground">
            Preview styles (type above to customize):
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {STYLES.map((style) => (
              <div key={style.key} className="rounded-xl bg-secondary p-4">
                <span className="text-xs font-medium text-muted-foreground">
                  {style.label}
                </span>
                <p
                  className="mt-1 text-lg"
                  style={{ fontFamily: "var(--font-noto-math), 'Segoe UI Symbol', sans-serif" }}
                >
                  {style.example}
                </p>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
