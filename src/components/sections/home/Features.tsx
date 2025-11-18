import React from 'react';
import {
  CheckCircle,
  Zap,
  Shield,
  Clock,
  BarChart3,
  Users,
  CreditCard,
  FileText,
  Globe,
  Smartphone,
} from 'lucide-react';

interface FeatureItem {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  highlight?: boolean;
}

const features: FeatureItem[] = [
  {
    icon: Zap,
    title: 'Lightning Fast Invoicing',
    description:
      'Create and send professional invoices in under 30 seconds with our streamlined interface.',
    highlight: true,
  },
  {
    icon: Shield,
    title: 'Bank-Level Security',
    description:
      'Your financial data is protected with enterprise-grade encryption and security protocols.',
  },
  {
    icon: Clock,
    title: 'Get Paid 3x Faster',
    description:
      'Automated payment reminders and multiple payment options help you collect payments quickly.',
  },
  {
    icon: BarChart3,
    title: 'Real-Time Analytics',
    description: 'Track your business performance with detailed insights and financial reporting.',
  },
  {
    icon: Users,
    title: 'Client Management',
    description:
      'Organize your customers with a built-in CRM designed specifically for small businesses.',
  },
  {
    icon: CreditCard,
    title: 'Multiple Payment Methods',
    description:
      'Accept credit cards, bank transfers, and digital wallets with integrated payment processing.',
  },
  {
    icon: FileText,
    title: 'Professional Templates',
    description: 'Choose from dozens of customizable invoice templates that match your brand.',
  },
  {
    icon: Globe,
    title: 'Multi-Currency Support',
    description:
      'Work with international clients using 150+ currencies and automatic exchange rates.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Ready',
    description: 'Manage your invoices on the go with our responsive design and mobile app.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <CheckCircle className="w-4 h-4" />
            <span data-editable="badge">Everything You Need</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            <span data-editable="title">Powerful Features for</span>
            <br />
            <span data-editable="titleHighlight" className="text-primary">
              Small Businesses
            </span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="description">
              Built specifically for small businesses and freelancers who need professional
              invoicing without the complexity of enterprise software.
            </span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className={`group relative p-8 rounded-2xl border transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1 ${
                  feature.highlight
                    ? 'bg-primary/5 border-primary/20 ring-1 ring-primary/10'
                    : 'bg-card border-border hover:border-primary/30'
                }`}
              >
                {/* Highlight Badge */}
                {feature.highlight && (
                  <div className="absolute -top-3 left-6">
                    <div className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                      <span data-editable="popularBadge">Most Popular</span>
                    </div>
                  </div>
                )}

                {/* Icon */}
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-6 transition-colors duration-300 ${
                    feature.highlight
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground'
                  }`}
                >
                  <IconComponent className="w-6 h-6" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                  <span data-editable={`feature${index}Title`}>{feature.title}</span>
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  <span data-editable={`feature${index}Description`}>{feature.description}</span>
                </p>

                {/* Hover Effect Gradient */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <CheckCircle className="w-4 h-4 text-primary" />
            <span data-editable="guarantee">30-day money-back guarantee</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-lg font-semibold transition-colors duration-200 shadow-lg hover:shadow-xl">
              <span data-editable="ctaText">Start Free Trial</span>
            </button>

            <button className="text-primary hover:text-primary/80 font-semibold transition-colors duration-200">
              <span data-editable="secondaryCta">View All Features →</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
