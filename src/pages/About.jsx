import { Heart, Shield, Users, Sparkles, Eye, MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'

const values = [
  {
    icon: Heart,
    title: 'Presence Over Performance',
    description: 'Eye contact, mindful intros, and values-aligned prompts. Be yourself, not your profile. We create spaces where authenticity is celebrated.',
  },
  {
    icon: Shield,
    title: 'Consent-First Culture',
    description: 'Respect, safety, and clear communication are non-negotiable. Our code of conduct ensures everyone feels comfortable and heard.',
  },
  {
    icon: Users,
    title: 'Curated Community',
    description: 'We maintain quality through thoughtful curation. Every event is designed to bring together people who value meaningful connections.',
  },
  {
    icon: Sparkles,
    title: 'Mindful Experiences',
    description: 'Host-led icebreakers, 1:1 rotation windows, and personal matchmaking touch. Every detail is designed for genuine connection.',
  },
]

const codeOfConduct = [
  {
    title: 'Respect Boundaries',
    points: [
      'Always ask for consent before physical contact',
      'Respect when someone says no or opts out',
      'Honor personal space and comfort levels',
      'Listen actively and don\'t interrupt',
    ],
  },
  {
    title: 'Mindful Communication',
    points: [
      'Practice active listening and presence',
      'Avoid phone use during conversations',
      'Be honest and authentic in your interactions',
      'Keep conversations respectful and inclusive',
    ],
  },
  {
    title: 'Safety & Conduct',
    points: [
      'No harassment, discrimination, or inappropriate behavior',
      'Follow venue rules regarding alcohol consumption',
      'Report any concerns to event hosts immediately',
      'Respect confidentiality of other attendees',
    ],
  },
  {
    title: 'Participation',
    points: [
      'Arrive on time and stay for the full event',
      'Participate in activities with an open mind',
      'Opt-out is always respected — no pressure',
      'Be present and engaged with fellow attendees',
    ],
  },
]

export default function About() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-secondary to-primary/20 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              About Conscious Dating
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              We organize matchmaking events across India that prioritize in-person connection, mindful communication, and respectful conduct.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Mission</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              In a world of endless swipes and superficial connections, we believe there's a better way. 
              <strong className="text-foreground"> Physical meetings over endless swipes.</strong> We bring together 
              conscious individuals who value authentic connection, mindful communication, and genuine relationships.
            </p>
          </div>

          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 mb-12">
            <h3 className="text-2xl font-bold mb-4 text-center">Our USP</h3>
            <p className="text-lg text-center text-muted-foreground">
              Physical meetings &gt; endless swipes. Personal matchmaking touch via curated guest lists and on-site hosts.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">What Makes It Conscious?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our approach to dating is built on four core principles
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-4">
                  <value.icon className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-bold mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How Events Work */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">How Events Work</h2>
            <p className="text-xl text-muted-foreground">
              Every event is designed for meaningful connection
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-xl">
                1
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Arrival & Welcome</h3>
                <p className="text-muted-foreground">
                  Check in with your QR code ticket. Our hosts will welcome you and explain the event flow.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-xl">
                2
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Icebreaker Activities</h3>
                <p className="text-muted-foreground">
                  Host-led activities to help everyone relax and start conversations naturally.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-xl">
                3
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">1:1 Rotation Windows</h3>
                <p className="text-muted-foreground">
                  Structured time for personal conversations. Meet multiple people in a comfortable setting.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-xl">
                4
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Free Mingling</h3>
                <p className="text-muted-foreground">
                  Open time to continue conversations, enjoy refreshments, and connect at your own pace.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-xl">
                5
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Follow-Up</h3>
                <p className="text-muted-foreground">
                  After the event, we'll send a feedback form and help facilitate connections if both parties are interested.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Code of Conduct */}
      <section id="conduct" className="py-20 bg-secondary text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-16">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield size={32} />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Code of Conduct</h2>
            <p className="text-xl text-gray-200">
              Every attendee must follow these guidelines to ensure a safe, respectful environment for all
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {codeOfConduct.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-sm p-6 rounded-xl"
              >
                <h3 className="text-xl font-bold mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-200">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 p-6 bg-primary/20 rounded-xl border border-primary/30">
            <p className="text-center text-lg">
              <strong>Zero Tolerance Policy:</strong> Any violation of our code of conduct may result in immediate removal 
              from the event and permanent ban from all future events. We reserve the right to refuse entry to anyone.
            </p>
          </div>
        </div>
      </section>

      {/* Safety Tips */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Safety Tips</h2>
            <p className="text-xl text-muted-foreground">
              Your safety is our priority
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-muted/30 p-6 rounded-xl">
              <h3 className="font-bold mb-2">Trust Your Instincts</h3>
              <p className="text-muted-foreground">
                If something doesn't feel right, speak to an event host immediately.
              </p>
            </div>
            <div className="bg-muted/30 p-6 rounded-xl">
              <h3 className="font-bold mb-2">Stay in Public Areas</h3>
              <p className="text-muted-foreground">
                Keep conversations in the main event space where hosts can see you.
              </p>
            </div>
            <div className="bg-muted/30 p-6 rounded-xl">
              <h3 className="font-bold mb-2">Drink Responsibly</h3>
              <p className="text-muted-foreground">
                Never leave your drink unattended. Follow venue alcohol policies.
              </p>
            </div>
            <div className="bg-muted/30 p-6 rounded-xl">
              <h3 className="font-bold mb-2">Share Your Plans</h3>
              <p className="text-muted-foreground">
                Let a friend know where you're going and when you expect to be back.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Legal Disclaimer */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center text-sm text-muted-foreground space-y-2">
            <p>
              <strong>consciously.date LLP</strong> is a connector platform only. We provide event listings, ticketing, and curated introductions.
            </p>
            <p>
              We are not a matrimonial service, escort service, or guarantee provider. We do not vet or guarantee user claims; attend and interact responsibly.
            </p>
            <p>
              What participants do at the venue is subject to venue rules and personal responsibility. We are liability-light: we connect; you choose.
            </p>
            <p className="pt-4">
              Jurisdiction: These Terms are governed by the laws of India. Exclusive jurisdiction with the courts at Mumbai, Maharashtra.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

