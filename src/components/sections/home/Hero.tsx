'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight, CheckCircle, Play, Zap, Shield, TrendingUp } from 'lucide-react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setActiveFeature(prev => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const config = {
    title: 'Invoice Smarter, Get Paid Faster',
    subtitle: 'The modern invoicing platform built for small businesses',
    description:
      'Create professional invoices in seconds, track payments automatically, and get paid 3x faster with our intelligent payment reminders.',
    ctaText: 'Start Free Trial',
    ctaHref: '#signup',
    secondaryCtaText: 'Watch Demo',
    secondaryCtaHref: '#demo',
    trustText: 'Trusted by 10,000+ small businesses',
    features: [
      {
        icon: Zap,
        title: 'Lightning Fast',
        description: 'Create invoices in under 30 seconds',
      },
      {
        icon: Shield,
        title: 'Bank-Level Security',
        description: 'Your data is encrypted and secure',
      },
      {
        icon: TrendingUp,
        title: 'Get Paid 3x Faster',
        description: 'Smart payment reminders that work',
      },
    ],
    stats: [
      { value: '10K+', label: 'Active Users' },
      { value: '$2M+', label: 'Invoices Processed' },
      { value: '99.9%', label: 'Uptime' },
      { value: '24/7', label: 'Support' },
    ],
  };

  return (
    <section className="relative min-h-screen bg-background overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
      <div className="absolute top-1/4 -right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Column - Content */}
          <div
            className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm text-primary">
              <CheckCircle className="w-4 h-4" />
              <span data-editable="trustText">{config.trustText}</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                <span data-editable="title">{config.title}</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                <span data-editable="subtitle">{config.subtitle}</span>
              </p>
            </div>

            {/* Description */}
            <p className="text-lg text-muted-foreground max-w-xl">
              <span data-editable="description">{config.description}</span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => (window.location.href = config.ctaHref)}
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-lg hover:bg-primary/90 transition-all duration-200 hover:scale-105 hover:shadow-lg"
              >
                <span data-editable="ctaText">{config.ctaText}</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => (window.location.href = config.secondaryCtaHref)}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground rounded-lg font-semibold text-lg hover:bg-secondary/80 transition-all duration-200 border border-border"
              >
                <Play className="w-5 h-5" />
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-border">
              {config.stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div
                    className="text-2xl font-bold text-foreground"
                    data-editable={`stat${index}Value`}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-sm text-muted-foreground"
                    data-editable={`stat${index}Label`}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Visual */}
          <div
            className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {/* Main Card */}
            <div className="relative bg-card border border-border rounded-2xl p-8 shadow-2xl">
              {/* Mock Invoice Interface */}
              <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 bg-primary rounded-lg" />
                  <div className="text-sm text-muted-foreground">Invoice #001</div>
                </div>

                {/* Invoice Details */}
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Amount Due</span>
                    <span className="text-2xl font-bold text-foreground">$2,450.00</span>
                  </div>

                  <div className="space-y-2">
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full w-3/4 transition-all duration-1000" />
                    </div>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Payment Progress</span>
                      <span>75% Complete</span>
                    </div>
                  </div>
                </div>

                {/* Features Showcase */}
                <div className="space-y-3">
                  {config.features.map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                      <div
                        key={index}
                        className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
                          activeFeature === index
                            ? 'bg-primary/10 border border-primary/20'
                            : 'bg-muted/50'
                        }`}
                      >
                        <div
                          className={`p-2 rounded-lg ${
                            activeFeature === index
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-background'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div
                            className="font-medium text-foreground text-sm"
                            data-editable={`feature${index}Title`}
                          >
                            {feature.title}
                          </div>
                          <div
                            className="text-xs text-muted-foreground"
                            data-editable={`feature${index}Description`}
                          >
                            {feature.description}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Action Button */}
                <button className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                  Send Invoice
                </button>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-chart-1 rounded-full animate-pulse" />
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-chart-2 rounded-full animate-pulse delay-1000" />
            </div>

            {/* Floating Cards */}
            <div className="absolute -top-6 -left-6 bg-card border border-border rounded-lg p-4 shadow-lg">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-chart-1 rounded-full animate-pulse" />
                <span className="text-sm font-medium text-foreground">Payment Received</span>
              </div>
              <div className="text-xs text-muted-foreground mt-1">$1,200.00</div>
            </div>

            <div className="absolute -bottom-6 -right-6 bg-card border border-border rounded-lg p-4 shadow-lg">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-chart-3 rounded-full animate-pulse" />
                <span className="text-sm font-medium text-foreground">Reminder Sent</span>
              </div>
              <div className="text-xs text-muted-foreground mt-1">2 minutes ago</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
