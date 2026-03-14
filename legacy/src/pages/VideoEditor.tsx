import { motion } from "framer-motion";
import { Scissors, Play, Type, Music, Image, Layers, Download, Share2 } from "lucide-react";

const VideoEditor = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">Video Editor</h1>
        <p className="text-muted-foreground">Fine-tune your AI-generated videos.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        {/* Preview Area */}
        <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
          <div className="aspect-[9/16] max-h-[500px] mx-auto bg-muted/50 flex items-center justify-center relative">
            <div className="flex flex-col items-center gap-3 text-muted-foreground">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Play className="h-7 w-7 text-primary ml-1" />
              </div>
              <p className="text-sm">Select a video to edit</p>
            </div>
          </div>
          {/* Timeline */}
          <div className="border-t border-border p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Timeline</span>
              <span className="text-xs text-muted-foreground">0:00 / 0:30</span>
            </div>
            <div className="h-10 rounded-lg bg-muted/50 flex items-center px-2 gap-1">
              {Array.from({ length: 20 }).map((_, i) => (
                <div
                  key={i}
                  className="flex-1 h-6 rounded-sm bg-primary/20"
                  style={{ opacity: 0.3 + Math.random() * 0.7 }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Tools Panel */}
        <div className="space-y-4">
          {[
            { icon: Type, label: "Captions", desc: "Edit subtitle styles" },
            { icon: Music, label: "Audio", desc: "Background music & voiceover" },
            { icon: Image, label: "B-Roll", desc: "Replace or add visuals" },
            { icon: Layers, label: "Transitions", desc: "Scene transitions" },
            { icon: Scissors, label: "Trim", desc: "Cut and rearrange clips" },
          ].map((tool) => (
            <button
              key={tool.label}
              className="flex w-full items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-card transition-all hover:border-primary/50 hover:shadow-glow text-left"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <tool.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium">{tool.label}</p>
                <p className="text-xs text-muted-foreground">{tool.desc}</p>
              </div>
            </button>
          ))}

          <div className="flex gap-2 pt-2">
            <button className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium transition-colors hover:bg-muted">
              <Download className="h-4 w-4" />
              Export
            </button>
            <button className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg gradient-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow">
              <Share2 className="h-4 w-4" />
              Publish
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default VideoEditor;
