import { motion } from "framer-motion";
import { User, Bell, Palette, Shield, CreditCard, Globe } from "lucide-react";

const SettingsPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-8 max-w-3xl"
    >
      <div>
        <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">Settings</h1>
        <p className="text-muted-foreground">Manage your account and preferences.</p>
      </div>

      {/* Profile */}
      <div className="rounded-xl border border-border bg-card p-6 shadow-card space-y-5">
        <div className="flex items-center gap-2">
          <User className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold">Profile</h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium mb-1.5">Full Name</label>
            <input
              defaultValue="Creator User"
              className="w-full rounded-lg border border-input bg-muted/50 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Email</label>
            <input
              defaultValue="creator@taizo.ai"
              className="w-full rounded-lg border border-input bg-muted/50 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>
        <button className="rounded-lg gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow">
          Save Changes
        </button>
      </div>

      {/* Settings Sections */}
      {[
        { icon: Bell, title: "Notifications", desc: "Configure email and push notification preferences" },
        { icon: Globe, title: "Connected Platforms", desc: "Manage connected social media accounts" },
        { icon: Palette, title: "Appearance", desc: "Theme and display preferences" },
        { icon: Shield, title: "Security", desc: "Password and two-factor authentication" },
        { icon: CreditCard, title: "Billing", desc: "Manage subscription and payment methods" },
      ].map((section) => (
        <button
          key={section.title}
          className="w-full flex items-center gap-4 rounded-xl border border-border bg-card p-5 shadow-card transition-all hover:border-primary/30 hover:shadow-elevated text-left"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
            <section.icon className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium">{section.title}</p>
            <p className="text-xs text-muted-foreground">{section.desc}</p>
          </div>
        </button>
      ))}
    </motion.div>
  );
};

export default SettingsPage;
