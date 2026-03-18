import React from 'react';
import { Helmet } from 'react-helmet';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import DashboardPreview from '@/components/DashboardPreview.jsx';
import HeroIllustration from '@/components/HeroIllustration.jsx';
import { Calendar, BookOpen, Video, MessageCircle, TrendingUp, Users, Clock, DollarSign, Lock, Shield, FileCheck, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const HomePage = ({ onJoinNowClick }) => {
  const statistics = [
    { icon: Users, value: '84%', label: 'Women with severe menstrual pain' },
    { icon: Clock, value: '20%', label: 'Missing work or school monthly' },
    { icon: Heart, value: '67%', label: 'Feeling dismissed by healthcare' },
    { icon: TrendingUp, value: '73%', label: 'Relying on internet advice' }
  ];

  const digitalShiftStats = [
    { label: 'Femtech market growth', value: '$50B by 2025', highlight: true },
    { label: 'Women using cycle tracking', value: '200M+', highlight: false },
    { label: 'Telehealth rise', value: '38% annually', highlight: false },
    { label: '2030 market projection', value: '$103B', highlight: true }
  ];

  const trackFeatures = [
    { icon: Calendar, label: 'Calendar view' },
    { icon: TrendingUp, label: 'Period prediction' },
    { icon: Heart, label: 'Ovulation tracking' },
    { icon: FileCheck, label: 'Symptom logging' },
    { icon: Clock, label: 'Cycle length analysis' },
    { icon: TrendingUp, label: 'Hormonal phases' }
  ];

  const adviceFeatures = [
    { icon: BookOpen, label: 'Article feed' },
    { icon: Video, label: 'Educational videos' },
    { icon: Heart, label: 'Hormone education' },
    { icon: MessageCircle, label: 'Q&A community' },
    { icon: MessageCircle, label: 'AI chat support' }
  ];

  const premiumFeatures = [
    'Advanced cycle predictions',
    'Personalized health insights',
    'Priority support access',
    'Exclusive educational content',
    'Custom symptom tracking'
  ];

  const reassuranceItems = [
    { icon: Shield, label: 'Private & encrypted' },
    { icon: FileCheck, label: 'Doctor-reviewed content' },
    { icon: Heart, label: 'Built for long-term menstrual health' }
  ];

  return (
    <>
      <Helmet>
        <title>Wini - Every Cycle, Understood</title>
        <meta name="description" content="Track, treat, and navigate your menstrual health with clarity and structured care. Join Wini for comprehensive cycle tracking and expert guidance." />
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="py-12 md:py-20 px-6 overflow-hidden">
          <div className="container mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-6 z-10"
              >
                <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
                  Every Cycle, Understood
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Track, treat, and navigate your menstrual health with clarity and structured care.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Button
                    onClick={onJoinNowClick}
                    className="bg-secondary hover:bg-secondary/90 text-white px-8 py-6 text-lg transition-all duration-200 hover:scale-105 shadow-lg"
                  >
                    Join Now
                  </Button>
                  <Button
                    variant="outline"
                    className="border-2 border-primary text-primary hover:bg-primary/10 px-8 py-6 text-lg transition-all duration-200"
                  >
                    Learn More
                  </Button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex justify-center lg:justify-end relative w-full"
              >
                <div className="w-full max-w-2xl lg:scale-110 lg:origin-right">
                  <HeroIllustration />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Emotional Anchor Section */}
        <section className="py-20 px-6 bg-muted/30">
          <div className="container mx-auto text-center max-w-3xl">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-2xl md:text-3xl text-foreground/80 leading-relaxed italic"
            >
              "Your menstrual health deserves more than guesswork and scattered advice."
            </motion.p>
          </div>
        </section>

        {/* The Current Reality Section */}
        <section className="py-20 px-6">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                The Current Reality
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Millions of women face these challenges every month
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {statistics.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="bg-card border-border/50 shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <CardContent className="p-6 text-center space-y-4">
                      <div className="flex justify-center">
                        <div className="p-3 bg-primary/10 rounded-full">
                          <stat.icon className="w-8 h-8 text-primary" />
                        </div>
                      </div>
                      <div className="text-4xl font-bold text-primary">{stat.value}</div>
                      <p className="text-sm text-foreground/70">{stat.label}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* The Digital Shift Section */}
        <section className="py-20 px-6 bg-muted/30">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                The Digital Shift
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                The future of menstrual health is here
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {digitalShiftStats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-card border border-border/50 rounded-xl p-6 shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-foreground/70">{stat.label}</span>
                    <span className={`text-2xl font-bold ${stat.highlight ? 'text-accent' : 'text-primary'}`}>
                      {stat.value}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* The Opportunity Section */}
        <section className="py-20 px-6">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-4xl mx-auto"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
                The Opportunity
              </h2>
              <p className="text-2xl md:text-3xl text-foreground/80 leading-relaxed">
                Millions of women manage their cycles without structured support. Wini exists to bring clarity to menstrual health.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Feature Preview Section */}
        <section className="py-20 px-6 bg-muted/30">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                What Wini Offers
              </h2>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
              {/* TRACK Feature */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <Card className="bg-card border-border/50 shadow-xl h-full">
                  <CardContent className="p-8">
                    <h3 className="text-3xl font-bold text-primary mb-6">TRACK</h3>
                    <div className="space-y-4">
                      {trackFeatures.map((feature, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <div className="p-2 bg-primary/10 rounded-lg">
                            <feature.icon className="w-5 h-5 text-primary" />
                          </div>
                          <span className="text-foreground/80">{feature.label}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-8">
                      <DashboardPreview />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* ADVICE Feature */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <Card className="bg-card border-border/50 shadow-xl h-full">
                  <CardContent className="p-8">
                    <h3 className="text-3xl font-bold text-secondary mb-6">ADVICE</h3>
                    <div className="space-y-4">
                      {adviceFeatures.map((feature, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <div className="p-2 bg-secondary/10 rounded-lg">
                            <feature.icon className="w-5 h-5 text-secondary" />
                          </div>
                          <span className="text-foreground/80">{feature.label}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-8 p-6 bg-muted/50 rounded-xl">
                      <p className="text-foreground/70 italic">
                        "Access expert-reviewed content, educational resources, and community support to make informed decisions about your menstrual health."
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Premium Waitlist Card */}
        <section className="py-20 px-6">
          <div className="container mx-auto max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="bg-card/85 backdrop-blur-md border border-primary/30 shadow-2xl rounded-2xl overflow-hidden">
                <CardContent className="p-10">
                  <div className="text-center space-y-6">
                    <div className="flex justify-center">
                      <Lock className="w-12 h-12 text-primary" />
                    </div>
                    <h3 className="text-3xl font-bold text-foreground">🔒 Unlock What's Next</h3>
                    
                    <div className="space-y-3 py-6">
                      {premiumFeatures.map((feature, index) => (
                        <div
                          key={index}
                          className="text-foreground/70 opacity-70"
                          style={{
                            filter: 'blur(0.5px)',
                            background: index === premiumFeatures.length - 1 
                              ? 'linear-gradient(to bottom, rgba(255,255,255,0.1), rgba(255,255,255,0))' 
                              : 'none'
                          }}
                        >
                          {feature}
                        </div>
                      ))}
                    </div>

                    <p className="text-foreground/80 text-lg">
                      Founding members will unlock early access to our most advanced menstrual insights.
                    </p>

                    <Button
                      onClick={onJoinNowClick}
                      className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg transition-all duration-200 hover:scale-105 shadow-lg w-full sm:w-auto"
                    >
                      Join the Waitlist
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* Final Landing Close Section */}
        <section className="py-20 px-6 bg-primary/5">
          <div className="container mx-auto max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center space-y-8"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                Your cycle is not a mystery.
              </h2>
              <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
                Join thousands of women who are taking control of their menstrual health with structured, evidence-based tracking and support.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
                <Button
                  onClick={onJoinNowClick}
                  className="bg-secondary hover:bg-secondary/90 text-white px-10 py-6 text-lg transition-all duration-200 hover:scale-105 shadow-lg"
                >
                  Begin with Wini
                </Button>
                <Button
                  variant="ghost"
                  className="text-foreground/70 hover:text-foreground px-10 py-6 text-lg"
                >
                  Already have access? Sign in
                </Button>
              </div>

              {/* Reassurance Strip */}
              <div className="pt-12 mt-12 border-t border-border/30">
                <div className="flex flex-col md:flex-row justify-center items-center gap-8">
                  {reassuranceItems.map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <item.icon className="w-5 h-5 text-primary" />
                      <span className="text-sm text-foreground/70">{item.label}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mt-6 italic">
                  Care should feel calm.
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default HomePage;