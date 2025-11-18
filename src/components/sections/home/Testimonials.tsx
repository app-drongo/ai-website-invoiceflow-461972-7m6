import React from 'react';
import { Star, Quote } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar: string;
}

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Sarah Chen',
      role: 'Founder',
      company: 'Design Studio Pro',
      content:
        "This invoicing platform has completely transformed how we handle billing. We've reduced our payment collection time from 45 days to just 12 days on average. The automated reminders and professional templates make such a difference.",
      rating: 5,
      avatar: 'SC',
    },
    {
      id: 2,
      name: 'Marcus Rodriguez',
      role: 'CEO',
      company: 'TechFlow Solutions',
      content:
        'As a growing startup, we needed something simple yet powerful. The dashboard gives us complete visibility into our cash flow, and the mobile app means I can send invoices from anywhere. Game changer!',
      rating: 5,
      avatar: 'MR',
    },
    {
      id: 3,
      name: 'Emily Watson',
      role: 'Freelance Consultant',
      company: 'Watson Consulting',
      content:
        'I was spending hours every week on invoicing and follow-ups. Now it takes me minutes, and I get paid 3x faster. The time tracking integration is perfect for my consulting work.',
      rating: 5,
      avatar: 'EW',
    },
    {
      id: 4,
      name: 'David Kim',
      role: 'Owner',
      company: "Kim's Digital Agency",
      content:
        'The professional look of these invoices has elevated our brand perception. Clients take us more seriously, and the payment portal makes it so easy for them to pay immediately.',
      rating: 5,
      avatar: 'DK',
    },
    {
      id: 5,
      name: 'Lisa Thompson',
      role: 'Co-founder',
      company: 'Creative Collective',
      content:
        "We've tried 5 different invoicing tools, and this is by far the best. The customer support is incredible, and the features just work exactly as you'd expect them to.",
      rating: 5,
      avatar: 'LT',
    },
    {
      id: 6,
      name: 'James Park',
      role: 'Director',
      company: 'Park Marketing',
      content:
        "The analytics dashboard helps us understand our payment patterns and optimize our cash flow. We've improved our payment terms and reduced late payments by 80%.",
      rating: 5,
      avatar: 'JP',
    },
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'text-yellow-400 fill-current' : 'text-muted-foreground'
        }`}
      />
    ));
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
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Star className="w-4 h-4 fill-current" />
            <span data-editable="badge">Trusted by 10,000+ businesses</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            <span data-editable="title">What our customers say</span>
          </h2>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">
              Join thousands of small businesses who've transformed their invoicing process and
              improved their cash flow
            </span>
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">
              <span data-editable="stat1Value">4.9/5</span>
            </div>
            <div className="flex justify-center mb-2">{renderStars(5)}</div>
            <p className="text-muted-foreground">
              <span data-editable="stat1Label">Average rating</span>
            </p>
          </div>

          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">
              <span data-editable="stat2Value">10,000+</span>
            </div>
            <p className="text-muted-foreground">
              <span data-editable="stat2Label">Happy customers</span>
            </p>
          </div>

          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">
              <span data-editable="stat3Value">$50M+</span>
            </div>
            <p className="text-muted-foreground">
              <span data-editable="stat3Label">Invoices processed</span>
            </p>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group relative overflow-hidden"
            >
              {/* Quote icon */}
              <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote className="w-8 h-8 text-primary" />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">{renderStars(testimonial.rating)}</div>

              {/* Content */}
              <blockquote className="text-foreground mb-6 leading-relaxed">
                <span data-editable={`testimonial${testimonial.id}Content`}>
                  "{testimonial.content}"
                </span>
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-semibold">
                  <span data-editable={`testimonial${testimonial.id}Avatar`}>
                    {testimonial.avatar}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-foreground">
                    <span data-editable={`testimonial${testimonial.id}Name`}>
                      {testimonial.name}
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <span data-editable={`testimonial${testimonial.id}Role`}>
                      {testimonial.role}
                    </span>
                    {' at '}
                    <span data-editable={`testimonial${testimonial.id}Company`}>
                      {testimonial.company}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center bg-card border border-border rounded-2xl p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            <span data-editable="ctaTitle">Ready to join them?</span>
          </h3>

          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            <span data-editable="ctaSubtitle">
              Start your free trial today and see why thousands of businesses trust us with their
              invoicing
            </span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors">
              <span data-editable="primaryCta">Start Free Trial</span>
            </button>

            <button className="bg-secondary text-secondary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-secondary/80 transition-colors">
              <span data-editable="secondaryCta">View Pricing</span>
            </button>
          </div>

          <p className="text-sm text-muted-foreground mt-4">
            <span data-editable="guarantee">No credit card required • 14-day free trial</span>
          </p>
        </div>
      </div>
    </section>
  );
}
