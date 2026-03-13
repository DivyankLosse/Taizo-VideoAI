import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Sparkles, Video, CalendarDays, BarChart3, ArrowRight, Zap, Play } from "lucide-react";

const features = [
  { icon: Sparkles, title: "AI Video Generation", desc: "Transform text, blogs, and tweets into stunning short videos" },
  { icon: Video, title: "Smart Editor", desc: "Fine-tune with captions, music, B-roll, and transitions" },
  { icon: CalendarDays, title: "Auto Scheduler", desc: "Schedule and publish to TikTok, Reels, Shorts & more" },
  { icon: BarChart3, title: "Analytics", desc: "Track performance and get AI-powered growth insights" },
];

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background dark">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 lg:px-12 border-b border-border">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary">
            <Video className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-display text-lg font-bold tracking-tight">
            Taizo<span className="text-primary">VideoAI</span>
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/dashboard" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Dashboard
          </Link>
          <Link
            to="/pricing"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Pricing
          </Link>
          <Link
            to="/dashboard"
            className="rounded-lg gradient-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02]"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 py-20 lg:px-12 lg:py-32 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground">
            <Zap className="h-3 w-3 text-primary" />
            AI-Powered Video Creation Platform
          </div>
          <h1 className="text-4xl font-bold tracking-tight lg:text-6xl leading-tight">
            Create viral short videos{" "}
            <span className="text-primary">in seconds</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Generate, edit, and auto-schedule short-form videos for TikTok, Reels, and YouTube Shorts. 
            Powered by AI — no editing skills needed.
          </p>
          <div className="flex items-center justify-center gap-4 pt-4">
            <Link
              to="/generator"
              className="inline-flex items-center gap-2 rounded-lg gradient-primary px-8 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02]"
            >
              <Sparkles className="h-4 w-4" />
              Start Generating
            </Link>
            <button className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-8 py-3 text-sm font-semibold transition-colors hover:bg-muted">
              <Play className="h-4 w-4" />
              Watch Demo
            </button>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="px-6 py-20 lg:px-12 border-t border-border">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold lg:text-3xl">Everything you need to go viral</h2>
            <p className="text-muted-foreground mt-2">From idea to published — fully automated.</p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i, duration: 0.4 }}
                className="rounded-xl border border-border bg-card p-6 shadow-card transition-all hover:shadow-elevated hover:border-primary/30"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 mb-4">
                  <f.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-1">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 lg:px-12">
        <div className="max-w-3xl mx-auto text-center rounded-2xl border border-primary/30 bg-card p-12 shadow-glow">
          <h2 className="text-2xl font-bold lg:text-3xl mb-4">Ready to create your first AI video?</h2>
          <p className="text-muted-foreground mb-8">Join thousands of creators using Taizo VideoAI to scale their content.</p>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 rounded-lg gradient-primary px-8 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02]"
          >
            Get Started Free
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-8 lg:px-12">
        <div className="flex items-center justify-between max-w-5xl mx-auto">
          <span className="text-sm text-muted-foreground">© 2026 Taizo VideoAI. All rights reserved.</span>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
