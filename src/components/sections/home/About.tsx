import React from 'react';
import { CheckCircle, Users, Target, Award, TrendingUp, Shield } from 'lucide-react';

export default function About() {
  const stats = [
    { number: '10,000+', label: 'Small Businesses Served' },
    { number: '99.9%', label: 'Uptime Guarantee' },
    { number: '$50M+', label: 'Invoices Processed' },
    { number: '4.9/5', label: 'Customer Rating' },
  ];

  const values = [
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Small Business First',
      description:
        'Built specifically for small businesses and freelancers who need powerful invoicing without the complexity.',
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Simplicity Focused',
      description:
        'We believe invoicing should be simple. Create, send, and get paid faster with our intuitive platform.',
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Security First',
      description:
        "Bank-level security and compliance ensure your financial data and your clients' information stay protected.",
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Growth Enabler',
      description:
        'Our tools help you get paid faster, track performance, and focus on growing your business.',
    },
  ];

  const milestones = [
    {
      year: '2020',
      title: 'Founded',
      description: 'Started with a simple mission: make invoicing effortless for small businesses.',
    },
    {
      year: '2021',
      title: 'First 1,000 Users',
      description: 'Reached our first milestone with businesses saving 10+ hours per week.',
    },
    {
      year: '2022',
      title: 'Payment Integration',
      description: 'Launched integrated payments, reducing payment time by 65%.',
    },
    {
      year: '2023',
      title: 'AI-Powered Features',
      description: 'Introduced smart automation and AI-driven insights.',
    },
    {
      year: '2024',
      title: '10,000+ Businesses',
      description: 'Now serving over 10,000 small businesses worldwide.',
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Award className="w-4 h-4" />
            <span data-editable="badge">About InvoiceFlow</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            <span data-editable="title">Empowering Small Businesses</span>
            <br />
            <span data-editable="subtitle" className="text-primary">
              One Invoice at a Time
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="description">
              We're on a mission to simplify invoicing for small businesses and freelancers. Founded
              by entrepreneurs who understand the challenges of running a small business, we've
              built the most intuitive invoicing platform that helps you get paid faster.
            </span>
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  <span data-editable={`stat${index + 1}Number`}>{stat.number}</span>
                </div>
                <div className="text-muted-foreground font-medium">
                  <span data-editable={`stat${index + 1}Label`}>{stat.label}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Story Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              <span data-editable="storyTitle">Our Story</span>
            </h2>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                <span data-editable="storyParagraph1">
                  InvoiceFlow was born out of frustration. As small business owners ourselves, we
                  were tired of complicated invoicing software that took hours to learn and cost a
                  fortune to maintain. We knew there had to be a better way.
                </span>
              </p>
              <p>
                <span data-editable="storyParagraph2">
                  In 2020, we set out to build the invoicing platform we wished existed. Something
                  simple enough to use on day one, powerful enough to grow with your business, and
                  affordable for companies of any size.
                </span>
              </p>
              <p>
                <span data-editable="storyParagraph3">
                  Today, over 10,000 small businesses trust InvoiceFlow to handle their invoicing.
                  We've processed over $50 million in invoices and helped our customers save
                  thousands of hours that they can now spend growing their businesses.
                </span>
              </p>
            </div>
            <div className="flex items-center gap-4 mt-8">
              <CheckCircle className="w-6 h-6 text-primary flex-shrink-0" />
              <span className="text-foreground font-medium">
                <span data-editable="commitment">
                  Committed to small business success since day one
                </span>
              </span>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl p-8">
              <div className="bg-card border border-border rounded-2xl p-8 shadow-xl">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <Users className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">
                        <span data-editable="missionTitle">Our Mission</span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        <span data-editable="missionSubtitle">What drives us every day</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable="missionDescription">
                      "To empower small businesses with simple, powerful tools that help them get
                      paid faster and focus on what they do best - serving their customers."
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              <span data-editable="valuesTitle">Our Values</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              <span data-editable="valuesDescription">
                The principles that guide everything we do and every decision we make.
              </span>
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="group">
                <div className="bg-card border border-border rounded-2xl p-6 h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className="text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    <span data-editable={`value${index + 1}Title`}>{value.title}</span>
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable={`value${index + 1}Description`}>{value.description}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              <span data-editable="timelineTitle">Our Journey</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              <span data-editable="timelineDescription">
                Key milestones in our mission to revolutionize small business invoicing.
              </span>
            </p>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-border"></div>
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  <div
                    className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}
                  >
                    <div className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-all duration-300">
                      <div className="text-2xl font-bold text-primary mb-2">
                        <span data-editable={`milestone${index + 1}Year`}>{milestone.year}</span>
                      </div>
                      <h3 className="text-xl font-semibold text-foreground mb-3">
                        <span data-editable={`milestone${index + 1}Title`}>{milestone.title}</span>
                      </h3>
                      <p className="text-muted-foreground">
                        <span data-editable={`milestone${index + 1}Description`}>
                          {milestone.description}
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="relative z-10">
                    <div className="w-4 h-4 bg-primary rounded-full border-4 border-background"></div>
                  </div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-3xl p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              <span data-editable="ctaTitle">Ready to Join Our Story?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              <span data-editable="ctaDescription">
                Join thousands of small businesses who trust InvoiceFlow to handle their invoicing.
                Start your free trial today and see why we're the #1 choice for small businesses.
              </span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold hover:bg-primary/90 transition-colors duration-200 shadow-lg hover:shadow-xl">
                <span data-editable="primaryCta">Start Free Trial</span>
              </button>
              <button className="bg-card border border-border text-foreground px-8 py-4 rounded-xl font-semibold hover:bg-accent transition-colors duration-200">
                <span data-editable="secondaryCta">Schedule Demo</span>
              </button>
            </div>
            <div className="flex items-center justify-center gap-6 mt-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-primary" />
                <span data-editable="guarantee1">No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-primary" />
                <span data-editable="guarantee2">14-day free trial</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-primary" />
                <span data-editable="guarantee3">Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
