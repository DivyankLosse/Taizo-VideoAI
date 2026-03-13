import { motion } from "framer-motion";
import { Check, Sparkles, Zap, Crown, Building2 } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    icon: Zap,
    description: "Perfect for trying out AI video generation",
    features: [
      "10 AI video generations / month",
      "Basic templates",
      "720p export",
      "Watermark on videos",
      "1 platform scheduling",
    ],
    cta: "Get Started",
    variant: "outline" as const,
  },
  {
    name: "Creator",
    price: "$29",
    period: "/month",
    icon: Sparkles,
    description: "For individual creators scaling content",
    features: [
      "100 videos / month",
      "All templates",
      "1080p HD export",
      "No watermark",
      "2 platform scheduling",
      "AI voiceover & captions",
      "Basic analytics",
    ],
    cta: "Start Creating",
    variant: "default" as const,
  },
  {
    name: "Pro",
    price: "$79",
    period: "/month",
    icon: Crown,
    description: "For professional creators & brands",
    features: [
      "Unlimited videos",
      "All templates + custom",
      "4K export",
      "Multi-platform publishing",
      "Advanced analytics",
      "AI avatar & talking head",
      "Custom voice cloning",
      "Priority rendering",
    ],
    cta: "Go Pro",
    variant: "primary" as const,
    popular: true,
  },
  {
    name: "Agency",
    price: "$199",
    period: "/month",
    icon: Building2,
    description: "For teams and agencies",
    features: [
      "Everything in Pro",
      "5 team members",
      "Workspace collaboration",
      "Bulk video generation",
      "Approval workflows",
      "Shared media library",
      "API access",
      "Dedicated support",
    ],
    cta: "Contact Sales",
    variant: "outline" as const,
  },
];

const Pricing = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-8"
    >
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">Choose Your Plan</h1>
        <p className="text-muted-foreground mt-2">Scale your content creation with the right plan for your needs.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative rounded-xl border bg-card p-6 shadow-card transition-all hover:shadow-elevated flex flex-col ${
              plan.popular ? "border-primary shadow-glow" : "border-border"
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full gradient-primary px-4 py-1 text-xs font-semibold text-primary-foreground">
                Most Popular
              </div>
            )}

            <div className="flex items-center gap-2 mb-4">
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${plan.popular ? "gradient-primary" : "bg-primary/10"}`}>
                <plan.icon className={`h-5 w-5 ${plan.popular ? "text-primary-foreground" : "text-primary"}`} />
              </div>
              <h2 className="text-lg font-semibold">{plan.name}</h2>
            </div>

            <div className="mb-2">
              <span className="text-3xl font-bold">{plan.price}</span>
              <span className="text-sm text-muted-foreground">{plan.period}</span>
            </div>
            <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>

            <ul className="space-y-2.5 mb-6 flex-1">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <button
              className={`w-full rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${
                plan.popular
                  ? "gradient-primary text-primary-foreground shadow-glow hover:scale-[1.02]"
                  : "border border-border bg-card hover:bg-muted"
              }`}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default Pricing;
