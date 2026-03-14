import { motion } from "framer-motion";
import { CalendarDays, Plus, Clock, Video } from "lucide-react";

const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const scheduledItems: Record<number, { title: string; platform: string; time: string }[]> = {
  3: [{ title: "AI Tools Roundup", platform: "TikTok", time: "9:00 AM" }],
  5: [{ title: "Growth Hacks #12", platform: "YouTube", time: "2:00 PM" }],
  8: [
    { title: "Morning Routine", platform: "Instagram", time: "7:00 AM" },
    { title: "Tech News Weekly", platform: "LinkedIn", time: "12:00 PM" },
  ],
  12: [{ title: "Productivity Tips", platform: "TikTok", time: "6:00 PM" }],
  15: [{ title: "SaaS Trends 2026", platform: "YouTube", time: "3:00 PM" }],
  19: [{ title: "Quick Recipe", platform: "Instagram", time: "11:00 AM" }],
  22: [{ title: "Startup Story", platform: "LinkedIn", time: "10:00 AM" }],
};

const platformColor: Record<string, string> = {
  TikTok: "bg-pink-500/10 text-pink-500",
  YouTube: "bg-red-500/10 text-red-500",
  Instagram: "bg-purple-500/10 text-purple-500",
  LinkedIn: "bg-blue-500/10 text-blue-500",
};

const Scheduler = () => {
  const daysInMonth = 31;
  const startDay = 5; // March 2026 starts on Thursday (index 3 for Mon-start, let's say 5 = Saturday for visual)

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-6"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">Content Scheduler</h1>
          <p className="text-muted-foreground">Plan and schedule your video content.</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-lg gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02]">
          <Plus className="h-4 w-4" />
          Schedule Video
        </button>
      </div>

      {/* Calendar Header */}
      <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
        <div className="flex items-center justify-between border-b border-border p-5">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-primary" />
            March 2026
          </h2>
          <div className="flex gap-2">
            <button className="rounded-lg border border-border px-3 py-1.5 text-sm hover:bg-muted">←</button>
            <button className="rounded-lg border border-border px-3 py-1.5 text-sm hover:bg-muted">→</button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7">
          {daysOfWeek.map((day) => (
            <div key={day} className="border-b border-r border-border p-3 text-center text-xs font-medium text-muted-foreground">
              {day}
            </div>
          ))}
          {Array.from({ length: startDay }).map((_, i) => (
            <div key={`empty-${i}`} className="border-b border-r border-border p-3 min-h-[100px]" />
          ))}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const items = scheduledItems[day];
            return (
              <div
                key={day}
                className="border-b border-r border-border p-2 min-h-[100px] hover:bg-muted/30 transition-colors cursor-pointer"
              >
                <span className="text-xs font-medium text-muted-foreground">{day}</span>
                {items?.map((item, idx) => (
                  <div
                    key={idx}
                    className={`mt-1 rounded-md px-2 py-1 text-[10px] font-medium ${platformColor[item.platform] || "bg-muted text-foreground"}`}
                  >
                    <div className="truncate">{item.title}</div>
                    <div className="flex items-center gap-1 opacity-75">
                      <Clock className="h-2.5 w-2.5" />
                      {item.time}
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {/* Upcoming Queue */}
      <div className="rounded-xl border border-border bg-card shadow-card">
        <div className="border-b border-border p-5">
          <h2 className="text-lg font-semibold">Upcoming Queue</h2>
        </div>
        <div className="divide-y divide-border">
          {Object.entries(scheduledItems)
            .flatMap(([day, items]) => items.map((item) => ({ ...item, day: Number(day) })))
            .sort((a, b) => a.day - b.day)
            .slice(0, 5)
            .map((item, i) => (
              <div key={i} className="flex items-center justify-between px-5 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted">
                    <Video className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="text-xs text-muted-foreground">
                      Mar {item.day} · {item.time}
                    </p>
                  </div>
                </div>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${platformColor[item.platform]}`}>
                  {item.platform}
                </span>
              </div>
            ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Scheduler;
