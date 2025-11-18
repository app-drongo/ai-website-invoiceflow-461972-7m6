'use client';

import React, { useState } from 'react';
import { Check, Star, Zap, Shield, Clock } from 'lucide-react';

interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
  cta: string;
  badge?: string;
}

interface PricingConfig {
  title: string;
  subtitle: string;
  billingToggle: {
    monthly: string;
    yearly: string;
    yearlyDiscount: string;
  };
  tiers: PricingTier[];
  guarantee: {
    title: string;
    description: string;
  };
  faq: {
    title: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  ctaSection: {
    title: string;
    description: string;
    buttonText: string;
    buttonHref: string;
  };
}

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const config: PricingConfig = {
    title: 'Simple, transparent pricing',
    subtitle: 'Choose the perfect plan for your business. Start free, upgrade when you need more.',
    billingToggle: {
      monthly: 'Monthly',
      yearly: 'Yearly',
      yearlyDiscount: 'Save 20%',
    },
    tiers: [
      {
        name: 'Starter',
        price: isYearly ? '$0' : '$0',
        period: 'forever',
        description: 'Perfect for freelancers and small businesses just getting started',
        features: [
          'Up to 5 invoices per month',
          'Basic invoice templates',
          'Email delivery',
          'Payment tracking',
          'Mobile app access',
          '24/7 support',
        ],
        cta: 'Start Free',
        badge: 'Most Popular',
      },
      {
        name: 'Professional',
        price: isYearly ? '$19' : '$24',
        period: isYearly ? '/month' : '/month',
        description: 'Everything you need to scale your invoicing and get paid faster',
        features: [
          'Unlimited invoices',
          'Custom branding',
          'Recurring invoices',
          'Advanced reporting',
          'Multi-currency support',
          'API access',
          'Priority support',
          'Late payment reminders',
        ],
        popular: true,
        cta: 'Start 14-day trial',
      },
      {
        name: 'Enterprise',
        price: isYearly ? '$49' : '$59',
        period: isYearly ? '/month' : '/month',
        description: 'Advanced features for growing businesses and teams',
        features: [
          'Everything in Professional',
          'Team collaboration',
          'Advanced integrations',
          'Custom workflows',
          'White-label solution',
          'Dedicated account manager',
          'Custom contracts',
          'Advanced security',
        ],
        cta: 'Contact Sales',
      },
    ],
    guarantee: {
      title: '30-day money-back guarantee',
      description: "Try risk-free. If you're not completely satisfied, we'll refund your money.",
    },
    faq: {
      title: 'Frequently asked questions',
      items: [
        {
          question: 'Can I change plans anytime?',
          answer:
            "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately and we'll prorate the billing.",
        },
        {
          question: 'What payment methods do you accept?',
          answer:
            'We accept all major credit cards, PayPal, and bank transfers. Enterprise customers can also pay by invoice.',
        },
        {
          question: 'Is there a setup fee?',
          answer: 'No setup fees, ever. You only pay for your monthly or yearly subscription.',
        },
        {
          question: 'Can I cancel anytime?',
          answer:
            'Yes, you can cancel your subscription at any time. Your account will remain active until the end of your billing period.',
        },
      ],
    },
    ctaSection: {
      title: 'Ready to get started?',
      description:
        'Join thousands of businesses already using our platform to streamline their invoicing.',
      buttonText: 'Start Free Trial',
      buttonHref: '#signup',
    },
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center mt-8 p-1 bg-muted rounded-lg w-fit mx-auto">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                !isYearly
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <span data-editable="monthlyLabel">{config.billingToggle.monthly}</span>
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all relative ${
                isYearly
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <span data-editable="yearlyLabel">{config.billingToggle.yearly}</span>
              <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                <span data-editable="yearlyDiscount">{config.billingToggle.yearlyDiscount}</span>
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {config.tiers.map((tier, index) => (
            <div
              key={index}
              className={`relative bg-card border rounded-2xl p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                tier.popular
                  ? 'border-primary shadow-lg scale-105'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              {/* Popular Badge */}
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2">
                    <Star className="w-4 h-4 fill-current" />
                    <span data-editable={`tier${index}Badge`}>{tier.badge || 'Most Popular'}</span>
                  </div>
                </div>
              )}

              {/* Plan Name */}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">
                  <span data-editable={`tier${index}Name`}>{tier.name}</span>
                </h3>
                <p className="text-muted-foreground">
                  <span data-editable={`tier${index}Description`}>{tier.description}</span>
                </p>
              </div>

              {/* Price */}
              <div className="text-center mb-8">
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-5xl font-bold">
                    <span data-editable={`tier${index}Price`}>{tier.price}</span>
                  </span>
                  <span className="text-muted-foreground">
                    <span data-editable={`tier${index}Period`}>{tier.period}</span>
                  </span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">
                      <span data-editable={`tier${index}Feature${featureIndex}`}>{feature}</span>
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                className={`w-full py-3 px-6 rounded-lg font-medium transition-all ${
                  tier.popular
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }`}
              >
                <span data-editable={`tier${index}Cta`}>{tier.cta}</span>
              </button>
            </div>
          ))}
        </div>

        {/* Guarantee */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-3 bg-card border rounded-full px-6 py-3">
            <Shield className="w-5 h-5 text-primary" />
            <span className="font-medium">
              <span data-editable="guaranteeTitle">{config.guarantee.title}</span>
            </span>
          </div>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            <span data-editable="guaranteeDescription">{config.guarantee.description}</span>
          </p>
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto mb-20">
          <h3 className="text-3xl font-bold text-center mb-12">
            <span data-editable="faqTitle">{config.faq.title}</span>
          </h3>
          <div className="space-y-4">
            {config.faq.items.map((item, index) => (
              <div key={index} className="bg-card border rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-accent/50 transition-colors"
                >
                  <span className="font-medium">
                    <span data-editable={`faqQuestion${index}`}>{item.question}</span>
                  </span>
                  <div
                    className={`transform transition-transform ${openFaq === index ? 'rotate-180' : ''}`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-4 text-muted-foreground">
                    <span data-editable={`faqAnswer${index}`}>{item.answer}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-12">
          <h3 className="text-3xl font-bold mb-4">
            <span data-editable="ctaTitle">{config.ctaSection.title}</span>
          </h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            <span data-editable="ctaDescription">{config.ctaSection.description}</span>
          </p>
          <button
            onClick={() => (window.location.href = config.ctaSection.buttonHref)}
            data-editable-href="ctaButtonHref"
            data-href={config.ctaSection.buttonHref}
            className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-medium hover:bg-primary/90 transition-all inline-flex items-center gap-2"
          >
            <Zap className="w-5 h-5" />
            <span data-editable="ctaButtonText">{config.ctaSection.buttonText}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
