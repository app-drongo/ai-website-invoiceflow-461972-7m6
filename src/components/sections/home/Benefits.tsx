import React from 'react';
import { CheckCircle, TrendingUp, Shield, Clock, Users, Zap } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      icon: Clock,
      title: 'Save 10+ Hours Weekly',
      description:
        'Automate invoice creation, sending, and follow-ups. Focus on growing your business instead of paperwork.',
      stat: '10+ hrs',
      statLabel: 'saved weekly',
    },
    {
      icon: TrendingUp,
      title: 'Get Paid 3x Faster',
      description:
        'Online payments, automated reminders, and instant notifications mean faster cash flow for your business.',
      stat: '3x',
      statLabel: 'faster payments',
    },
    {
      icon: Shield,
      title: 'Bank-Level Security',
      description:
        'Your financial data is protected with enterprise-grade encryption and secure payment processing.',
      stat: '256-bit',
      statLabel: 'encryption',
    },
    {
      icon: Users,
      title: 'Built for Small Teams',
      description:
        'Simple enough for solo entrepreneurs, powerful enough for growing teams. No complex setup required.',
      stat: '5 min',
      statLabel: 'setup time',
    },
    {
      icon: Zap,
      title: 'Instant Professional Look',
      description:
        'Beautiful, customizable invoice templates that make your small business look established and trustworthy.',
      stat: '50+',
      statLabel: 'templates',
    },
    {
      icon: CheckCircle,
      title: '99.9% Uptime Guarantee',
      description:
        'Reliable service you can count on. Your invoices are always accessible when you need them.',
      stat: '99.9%',
      statLabel: 'uptime',
    },
  ];

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <CheckCircle className="w-4 h-4" />
            <span data-editable="badge">Why Choose Our Platform</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            <span data-editable="title">Everything Your Small Business Needs to</span>{' '}
            <span className="text-primary">Thrive</span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">
              Join thousands of small businesses who've streamlined their invoicing and improved
              their cash flow with our all-in-one solution.
            </span>
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div
                key={index}
                className="group relative bg-card border border-border rounded-2xl p-8 hover:shadow-xl hover:shadow-primary/10 transition-all duration-500 hover:-translate-y-2"
              >
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative z-10">
                  {/* Icon and Stat */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors duration-300">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>

                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">
                        <span data-editable={`stat${index}`}>{benefit.stat}</span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        <span data-editable={`statLabel${index}`}>{benefit.statLabel}</span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                    <span data-editable={`benefitTitle${index}`}>{benefit.title}</span>
                  </h3>

                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable={`benefitDescription${index}`}>{benefit.description}</span>
                  </p>
                </div>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-2xl border-2 border-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center bg-gradient-to-r from-primary/10 via-primary/5 to-accent/10 rounded-3xl p-12 border border-primary/20">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              <span data-editable="ctaTitle">Ready to Transform Your Invoicing?</span>
            </h3>

            <p className="text-muted-foreground mb-8 text-lg">
              <span data-editable="ctaSubtitle">
                Join over 10,000 small businesses already saving time and getting paid faster.
              </span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-1">
                <span data-editable="primaryCta">Start Free Trial</span>
              </button>

              <button className="text-primary hover:text-primary/80 font-semibold px-8 py-4 transition-colors duration-300">
                <span data-editable="secondaryCta">View Pricing →</span>
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center justify-center gap-6 mt-8 pt-8 border-t border-border/50">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle className="w-4 h-4 text-primary" />
                <span data-editable="trustIndicator1">No setup fees</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle className="w-4 h-4 text-primary" />
                <span data-editable="trustIndicator2">Cancel anytime</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle className="w-4 h-4 text-primary" />
                <span data-editable="trustIndicator3">24/7 support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
