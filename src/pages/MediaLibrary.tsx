import { motion } from "framer-motion";
import { FolderOpen, Video, Search, Filter, Grid3X3, List, Upload, MoreHorizontal } from "lucide-react";
import { useState } from "react";

const mediaItems = [
  { id: 1, title: "AI Tools Roundup", duration: "0:28", platform: "TikTok", date: "Mar 3", status: "Published" },
  { id: 2, title: "Growth Hacks #12", duration: "0:45", platform: "YouTube", date: "Mar 5", status: "Published" },
  { id: 3, title: "Morning Routine", duration: "0:32", platform: "Instagram", date: "Mar 8", status: "Scheduled" },
  { id: 4, title: "Tech News Weekly", duration: "0:58", platform: "LinkedIn", date: "Mar 8", status: "Draft" },
  { id: 5, title: "Productivity Tips", duration: "0:22", platform: "TikTok", date: "Mar 12", status: "Published" },
  { id: 6, title: "SaaS Trends 2026", duration: "1:00", platform: "YouTube", date: "Mar 15", status: "Draft" },
  { id: 7, title: "Quick Recipe", duration: "0:18", platform: "Instagram", date: "Mar 19", status: "Scheduled" },
  { id: 8, title: "Startup Story", duration: "0:55", platform: "LinkedIn", date: "Mar 22", status: "Draft" },
];

const MediaLibrary = () => {
  const [view, setView] = useState<"grid" | "list">("grid");

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-6"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">Media Library</h1>
          <p className="text-muted-foreground">All your generated videos and assets.</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-lg gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02]">
          <Upload className="h-4 w-4" />
          Upload
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            placeholder="Search videos..."
            className="w-full rounded-lg border border-input bg-muted/50 pl-10 pr-4 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <button className="rounded-lg border border-border p-2.5 hover:bg-muted">
          <Filter className="h-4 w-4 text-muted-foreground" />
        </button>
        <div className="flex rounded-lg border border-border overflow-hidden">
          <button
            onClick={() => setView("grid")}
            className={`p-2.5 ${view === "grid" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"}`}
          >
            <Grid3X3 className="h-4 w-4" />
          </button>
          <button
            onClick={() => setView("list")}
            className={`p-2.5 ${view === "list" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"}`}
          >
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Grid View */}
      {view === "grid" ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {mediaItems.map((item) => (
            <div key={item.id} className="group rounded-xl border border-border bg-card shadow-card overflow-hidden transition-all hover:shadow-elevated hover:border-primary/30">
              <div className="aspect-[9/16] bg-muted/50 flex items-center justify-center relative">
                <Video className="h-8 w-8 text-muted-foreground/50" />
                <span className="absolute bottom-2 right-2 rounded-md bg-background/80 backdrop-blur-sm px-2 py-0.5 text-[10px] font-medium">
                  {item.duration}
                </span>
              </div>
              <div className="p-3 space-y-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium truncate">{item.title}</p>
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{item.platform} · {item.date}</span>
                  <span className={`text-[10px] font-medium rounded-full px-2 py-0.5 ${
                    item.status === "Published" ? "bg-emerald-500/10 text-emerald-500" :
                    item.status === "Scheduled" ? "bg-primary/10 text-primary" :
                    "bg-muted text-muted-foreground"
                  }`}>{item.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-border bg-card shadow-card divide-y divide-border">
          {mediaItems.map((item) => (
            <div key={item.id} className="flex items-center justify-between px-5 py-3 hover:bg-muted/30 transition-colors">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                  <Video className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.duration} · {item.platform} · {item.date}</p>
                </div>
              </div>
              <span className={`text-xs font-medium rounded-full px-2.5 py-0.5 ${
                item.status === "Published" ? "bg-emerald-500/10 text-emerald-500" :
                item.status === "Scheduled" ? "bg-primary/10 text-primary" :
                "bg-muted text-muted-foreground"
              }`}>{item.status}</span>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default MediaLibrary;
