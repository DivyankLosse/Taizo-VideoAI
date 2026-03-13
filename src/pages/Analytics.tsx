import { motion } from "framer-motion";
import { BarChart3, TrendingUp, Eye, Heart, Users, ArrowUpRight } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

const viewsData = [
  { name: "Mon", views: 1200 },
  { name: "Tue", views: 1800 },
  { name: "Wed", views: 2400 },
  { name: "Thu", views: 1900 },
  { name: "Fri", views: 3200 },
  { name: "Sat", views: 4100 },
  { name: "Sun", views: 3600 },
];

const engagementData = [
  { name: "TikTok", engagement: 12.4 },
  { name: "YouTube", engagement: 8.7 },
  { name: "Instagram", engagement: 10.2 },
  { name: "LinkedIn", engagement: 6.1 },
];

const topVideos = [
  { title: "10 AI Tools for 2026", views: "45.2K", likes: "3.1K", rate: "12.4%" },
  { title: "Morning Routine Tips", views: "32.8K", likes: "2.4K", rate: "9.8%" },
  { title: "SaaS Growth Hacks", views: "28.1K", likes: "1.9K", rate: "8.2%" },
  { title: "Quick Recipe Hacks", views: "21.5K", likes: "1.7K", rate: "7.6%" },
];

const Analytics = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">Analytics</h1>
        <p className="text-muted-foreground">Track your video performance across platforms.</p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Views", value: "127.5K", change: "+18%", icon: Eye },
          { label: "Engagement Rate", value: "9.2%", change: "+2.1%", icon: Heart },
          { label: "Followers Gained", value: "2,847", change: "+340", icon: Users },
          { label: "Avg Watch Time", value: "22s", change: "+3s", icon: TrendingUp },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-border bg-card p-5 shadow-card">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{stat.label}</span>
              <stat.icon className="h-4 w-4 text-primary" />
            </div>
            <div className="mt-2 flex items-end gap-2">
              <span className="text-2xl font-bold">{stat.value}</span>
              <span className="mb-0.5 flex items-center text-xs font-medium text-emerald-500">
                <ArrowUpRight className="h-3 w-3" />
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-5 shadow-card">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            Views This Week
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={viewsData}>
              <defs>
                <linearGradient id="viewsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(185 80% 50%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(185 80% 50%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(215 15% 55%)' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(215 15% 55%)' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(225 22% 11%)',
                  border: '1px solid hsl(225 18% 18%)',
                  borderRadius: '8px',
                  color: 'hsl(210 20% 92%)',
                  fontSize: '12px',
                }}
              />
              <Area type="monotone" dataKey="views" stroke="hsl(185 80% 50%)" fill="url(#viewsGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 shadow-card">
          <h2 className="text-lg font-semibold mb-4">Engagement by Platform</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={engagementData}>
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(215 15% 55%)' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(215 15% 55%)' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(225 22% 11%)',
                  border: '1px solid hsl(225 18% 18%)',
                  borderRadius: '8px',
                  color: 'hsl(210 20% 92%)',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="engagement" fill="hsl(185 80% 50%)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Videos */}
      <div className="rounded-xl border border-border bg-card shadow-card">
        <div className="border-b border-border p-5">
          <h2 className="text-lg font-semibold">Top Performing Videos</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="px-5 py-3 text-xs font-medium text-muted-foreground">Video</th>
                <th className="px-5 py-3 text-xs font-medium text-muted-foreground">Views</th>
                <th className="px-5 py-3 text-xs font-medium text-muted-foreground">Likes</th>
                <th className="px-5 py-3 text-xs font-medium text-muted-foreground">Engagement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {topVideos.map((v) => (
                <tr key={v.title} className="hover:bg-muted/30 transition-colors">
                  <td className="px-5 py-3 text-sm font-medium">{v.title}</td>
                  <td className="px-5 py-3 text-sm text-muted-foreground">{v.views}</td>
                  <td className="px-5 py-3 text-sm text-muted-foreground">{v.likes}</td>
                  <td className="px-5 py-3">
                    <span className="text-sm font-medium text-emerald-500">{v.rate}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default Analytics;
