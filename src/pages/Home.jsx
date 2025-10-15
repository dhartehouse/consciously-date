import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Calendar, MapPin, Users, Heart, Shield, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

// Mock data for upcoming events
const upcomingEvents = [
  {
    id: 1,
    title: 'INAUGURATION — Brunch Party',
    city: 'Delhi',
    venue: 'Social, Saket',
    date: '16 November 2025',
    time: '12:00 PM – 3:00 PM',
    price: '₹1,500',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop',
  },
  {
    id: 2,
    title: 'Rishikesh Social — Conscious Meetup',
    city: 'Rishikesh',
    venue: 'Aavya Wellness - Retreats, Stay, Cafe, Spa, Pottery',
    date: '23 November 2025',
    time: '6:00 PM – 9:00 PM',
    price: '₹1,500',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop',
  },
  {
    id: 3,
    title: 'Mumbai Social — Conscious Dating',
    city: 'Mumbai',
    venue: 'TBA',
    date: '30 November 2025',
    time: '6:00 PM – 9:00 PM',
    price: '₹1,500',
    image: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=800&h=600&fit=crop',
  },
]

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-secondary via-secondary to-primary/20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-10"></div>
        
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 text-balance">
              Meet in <span className="text-primary">real life</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Conscious. Consensual. IRL.
            </p>
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
              No endless swipes. Just real events with real people.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="gradient-primary text-lg px-8 py-6">
                <Link to="/events">Browse Events</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg px-8 py-6 bg-white/10 border-white text-white hover:bg-white hover:text-secondary">
                <Link to="/membership">Join Club — ₹600/mo</Link>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/50 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Conscious Dating?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Your people, your pace. Tickets. Meet. Connect.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-primary/5 to-primary/10 p-8 rounded-2xl border border-primary/20 hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-4">
                <Heart className="text-white" size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Presence Over Performance</h3>
              <p className="text-muted-foreground">
                Eye contact, mindful intros, and values-aligned prompts. Be yourself, not your profile.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-secondary/5 to-secondary/10 p-8 rounded-2xl border border-secondary/20 hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mb-4">
                <Shield className="text-white" size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Consent-First Culture</h3>
              <p className="text-muted-foreground">
                Respect, safety, and clear communication. Our code of conduct ensures everyone feels comfortable.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-primary/5 to-primary/10 p-8 rounded-2xl border border-primary/20 hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-4">
                <Sparkles className="text-white" size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Curated Experiences</h3>
              <p className="text-muted-foreground">
                Host-led icebreakers, 1:1 rotation windows, and personal matchmaking touch at every event.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Upcoming Events</h2>
            <p className="text-xl text-muted-foreground">
              Find your next connection at events across India
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Link to={`/events/${event.id}`} className="group block">
                  <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-4 right-4 bg-primary text-white px-4 py-2 rounded-full font-semibold">
                        {event.price}
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                        {event.title}
                      </h3>
                      <div className="space-y-2 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-2">
                          <MapPin size={16} className="text-primary" />
                          <span>{event.city} — {event.venue}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar size={16} className="text-primary" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Users size={16} className="text-primary" />
                          <span>{event.time}</span>
                        </div>
                      </div>
                      <Button className="w-full mt-4 gradient-primary">
                        View Details
                      </Button>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link to="/events">View All Events</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-secondary to-primary/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to meet your people?
            </h2>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              Join our club for all-access entry to events across India
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="gradient-primary text-lg px-8 py-6">
                <Link to="/membership">Join Club — ₹600/mo</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg px-8 py-6 bg-white/10 border-white text-white hover:bg-white hover:text-secondary">
                <Link to="/about">Learn More</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

