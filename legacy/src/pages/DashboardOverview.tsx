import { motion } from "framer-motion";
import { Video, TrendingUp, Calendar, Eye, Plus, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  { label: "Videos Created", value: "128", change: "+12%", icon: Video },
  { label: "Total Views", value: "45.2K", change: "+24%", icon: Eye },
  { label: "Scheduled", value: "14", change: "+3", icon: Calendar },
  { label: "Engagement", value: "8.7%", change: "+1.2%", icon: TrendingUp },
];

const recentVideos = [
  { title: "10 AI Tools You Need in 2026", platform: "TikTok", views: "12.4K", status: "Published" },
  { title: "How to Grow on YouTube Shorts", platform: "YouTube", views: "8.1K", status: "Published" },
  { title: "Morning Routine for Entrepreneurs", platform: "Instagram", views: "—", status: "Scheduled" },
  { title: "Top 5 SaaS Ideas", platform: "LinkedIn", views: "3.2K", status: "Published" },
  { title: "Quick Cooking Hack #47", platform: "TikTok", views: "—", status: "Draft" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

const DashboardOverview = () => {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-8">
      <motion.div variants={item} className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's your content overview.</p>
        </div>
        <Link
          to="/generator"
          className="inline-flex items-center gap-2 rounded-lg gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02]"
        >
          <Plus className="h-4 w-4" />
          New Video
        </Link>
      </motion.div>

      {/* Stats */}
      <motion.div variants={item} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-border bg-card p-5 shadow-card transition-shadow hover:shadow-elevated"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{stat.label}</span>
              <stat.icon className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2 flex items-end gap-2">
              <span className="text-2xl font-bold">{stat.value}</span>
              <span className="mb-0.5 text-xs font-medium text-emerald-500">{stat.change}</span>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Quick Generate */}
      <motion.div variants={item} className="rounded-xl border border-border bg-card p-6 shadow-card">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold">Quick Generate</h2>
        </div>
        <div className="flex gap-3">
          <input
            placeholder="Enter a prompt, paste a blog URL, or describe your video..."
            className="flex-1 rounded-lg border border-input bg-muted/50 px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <button className="rounded-lg gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02]">
            Generate
          </button>
        </div>
      </motion.div>

      {/* Recent Videos */}
      <motion.div variants={item} className="rounded-xl border border-border bg-card shadow-card">
        <div className="flex items-center justify-between border-b border-border p-5">
          <h2 className="text-lg font-semibold">Recent Videos</h2>
          <Link to="/media" className="text-sm text-primary hover:underline">
            View all
          </Link>
        </div>
        <div className="divide-y divide-border">
          {recentVideos.map((video) => (
            <div key={video.title} className="flex items-center justify-between px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                  <Video className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium">{video.title}</p>
                  <p className="text-xs text-muted-foreground">{video.platform}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="hidden text-sm text-muted-foreground sm:block">{video.views}</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    video.status === "Published"
                      ? "bg-emerald-500/10 text-emerald-500"
                      : video.status === "Scheduled"
                      ? "bg-primary/10 text-primary"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {video.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default DashboardOverview;
