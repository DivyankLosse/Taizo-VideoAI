import { motion } from "framer-motion";
import { Sparkles, Video, Mic, Type, Music, Image, Wand2, Upload, Link as LinkIcon } from "lucide-react";
import { useState } from "react";

const templates = [
  { name: "TikTok Trending", aspect: "9:16", color: "bg-pink-500/10 text-pink-500" },
  { name: "YouTube Shorts", aspect: "9:16", color: "bg-red-500/10 text-red-500" },
  { name: "Instagram Reels", aspect: "9:16", color: "bg-purple-500/10 text-purple-500" },
  { name: "LinkedIn Video", aspect: "1:1", color: "bg-blue-500/10 text-blue-500" },
  { name: "Corporate", aspect: "16:9", color: "bg-primary/10 text-primary" },
  { name: "Motivational", aspect: "9:16", color: "bg-amber-500/10 text-amber-500" },
];

const aiFeatures = [
  { icon: Mic, label: "AI Voiceover", desc: "Natural voice from script" },
  { icon: Type, label: "Auto Captions", desc: "Animated subtitles" },
  { icon: Music, label: "Background Music", desc: "AI-composed tracks" },
  { icon: Image, label: "B-Roll", desc: "AI-generated visuals" },
  { icon: Wand2, label: "Hook Generator", desc: "Scroll-stopping openers" },
];

const VideoGenerator = () => {
  const [inputType, setInputType] = useState<"prompt" | "url" | "upload">("prompt");

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">Video Generator</h1>
        <p className="text-muted-foreground">Create stunning short-form videos with AI in seconds.</p>
      </div>

      {/* Input Section */}
      <div className="rounded-xl border border-border bg-card p-6 shadow-card space-y-5">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold">Content Source</h2>
        </div>

        <div className="flex gap-2">
          {([
            { key: "prompt", icon: Type, label: "Text Prompt" },
            { key: "url", icon: LinkIcon, label: "Blog/URL" },
            { key: "upload", icon: Upload, label: "Upload Script" },
          ] as const).map((t) => (
            <button
              key={t.key}
              onClick={() => setInputType(t.key)}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                inputType === t.key
                  ? "bg-primary/10 text-primary ring-1 ring-primary/30"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              <t.icon className="h-4 w-4" />
              {t.label}
            </button>
          ))}
        </div>

        {inputType === "prompt" && (
          <textarea
            rows={4}
            placeholder="Describe your video... e.g., 'Create a motivational video about morning routines for entrepreneurs with upbeat music and dynamic transitions'"
            className="w-full rounded-lg border border-input bg-muted/50 px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
          />
        )}
        {inputType === "url" && (
          <input
            placeholder="Paste a blog post URL, tweet, or article link..."
            className="w-full rounded-lg border border-input bg-muted/50 px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        )}
        {inputType === "upload" && (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/30 p-10">
            <Upload className="h-8 w-8 text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground">Drop your script file or click to browse</p>
          </div>
        )}
      </div>

      {/* Template Selection */}
      <div className="rounded-xl border border-border bg-card p-6 shadow-card space-y-4">
        <h2 className="text-lg font-semibold">Choose Template</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {templates.map((t) => (
            <button
              key={t.name}
              className="group flex flex-col items-center gap-2 rounded-xl border border-border p-4 transition-all hover:border-primary/50 hover:shadow-glow"
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${t.color}`}>
                <Video className="h-5 w-5" />
              </div>
              <span className="text-xs font-medium text-center">{t.name}</span>
              <span className="text-[10px] text-muted-foreground">{t.aspect}</span>
            </button>
          ))}
        </div>
      </div>

      {/* AI Features Toggle */}
      <div className="rounded-xl border border-border bg-card p-6 shadow-card space-y-4">
        <h2 className="text-lg font-semibold">AI Features</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {aiFeatures.map((f) => (
            <label
              key={f.label}
              className="flex items-center gap-3 rounded-lg border border-border p-4 cursor-pointer transition-all hover:border-primary/50"
            >
              <input type="checkbox" defaultChecked className="accent-[hsl(var(--primary))] h-4 w-4" />
              <div>
                <p className="text-sm font-medium">{f.label}</p>
                <p className="text-xs text-muted-foreground">{f.desc}</p>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Generate Button */}
      <div className="flex justify-end">
        <button className="inline-flex items-center gap-2 rounded-lg gradient-primary px-8 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02]">
          <Sparkles className="h-4 w-4" />
          Generate Video
        </button>
      </div>
    </motion.div>
  );
};

export default VideoGenerator;
