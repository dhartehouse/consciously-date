import { Button } from '@/components/ui/button'
import { Check, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

const plans = [
  {
    name: 'Monthly',
    price: 600,
    period: 'month',
    description: 'Perfect for trying out the club',
    features: [
      'Free entry to all events',
      'Priority event notifications',
      'Cancel anytime',
      'Access to member-only events',
      'Personal matchmaking support',
    ],
  },
  {
    name: 'Annual',
    price: 4500,
    period: 'year',
    description: 'Best value — save ₹2,700/year',
    popular: true,
    features: [
      'Free entry to all events',
      'Priority event notifications',
      'Cancel anytime',
      'Access to member-only events',
      'Personal matchmaking support',
      'Early access to new cities',
      'Exclusive community perks',
    ],
  },
]

const faqs = [
  {
    question: 'What do I get with membership?',
    answer: 'Members get free entry to all consciously.date events across India while their membership is active. You also get priority notifications, access to member-only events, and personal matchmaking support.',
  },
  {
    question: 'Can I cancel anytime?',
    answer: 'Yes! You can cancel your membership at any time. Your access will continue until the end of your current billing period.',
  },
  {
    question: 'How many events can I attend?',
    answer: 'Unlimited! As a member, you can attend as many events as you want across all cities in India at no additional cost.',
  },
  {
    question: 'What if I miss a month?',
    answer: 'No problem! There\'s no obligation to attend events every month. Your membership gives you the flexibility to attend whenever you want.',
  },
  {
    question: 'Can I bring a friend?',
    answer: 'Your membership covers only you. Friends can purchase individual tickets or get their own membership.',
  },
  {
    question: 'Is there a refund policy?',
    answer: 'We offer a 7-day money-back guarantee. If you\'re not satisfied within the first week, we\'ll refund your membership fee.',
  },
]

export default function Membership() {
  const handleJoin = (planName) => {
    // In production, this would redirect to Stripe/CCAvenue
    alert(`Proceeding to checkout for ${planName} plan`)
  }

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
            <div className="inline-flex items-center gap-2 bg-primary/20 text-white px-4 py-2 rounded-full mb-6">
              <Sparkles size={20} />
              <span className="font-medium">Join the Club</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Unlimited Access to All Events
            </h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              Meet your people at events across India. One membership, endless connections.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative bg-white rounded-2xl p-8 ${
                  plan.popular
                    ? 'border-2 border-primary shadow-2xl scale-105'
                    : 'border border-border shadow-lg'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground mb-4">{plan.description}</p>
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-5xl font-bold">₹{plan.price.toLocaleString('en-IN')}</span>
                    <span className="text-muted-foreground">/{plan.period}</span>
                  </div>
                  {plan.name === 'Annual' && (
                    <div className="mt-2 text-sm text-primary font-medium">
                      Save ₹2,700 per year
                    </div>
                  )}
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check size={14} className="text-white" />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={`w-full text-lg py-6 ${
                    plan.popular ? 'gradient-primary' : ''
                  }`}
                  variant={plan.popular ? 'default' : 'outline'}
                  onClick={() => handleJoin(plan.name)}
                >
                  Join {plan.name}
                </Button>
              </motion.div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-12 text-center text-muted-foreground">
            <p className="mb-2">All plans include GST. Auto-renewal can be cancelled anytime.</p>
            <p>7-day money-back guarantee on all memberships.</p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Join the Club?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              More than just free events — it's a community of conscious daters
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-white">∞</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Unlimited Events</h3>
              <p className="text-muted-foreground">
                Attend as many events as you want across all cities in India
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-white">₹</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Save Money</h3>
              <p className="text-muted-foreground">
                Break even after just 3 events. Everything after is pure value.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-white">★</span>
              </div>
              <h3 className="text-xl font-bold mb-2">VIP Treatment</h3>
              <p className="text-muted-foreground">
                Priority notifications, member-only events, and personal support
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-muted/30 rounded-xl p-6"
              >
                <h3 className="text-xl font-bold mb-2">{faq.question}</h3>
                <p className="text-muted-foreground">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to join the club?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Start meeting your people at events across India
          </p>
          <Button
            size="lg"
            className="bg-white text-primary hover:bg-gray-100 text-lg px-8 py-6"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Choose Your Plan
          </Button>
        </div>
      </section>
    </div>
  )
}

