import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Calendar, MapPin, Users } from 'lucide-react'
import { motion } from 'framer-motion'

// Mock events data - in production, this would come from an API
const allEvents = [
  {
    id: 1,
    title: 'INAUGURATION — Brunch Party',
    city: 'Delhi',
    state: 'Delhi',
    venue: 'Social, Saket',
    date: '16 November 2025',
    time: '12:00 PM – 3:00 PM',
    price: '₹1,500',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop',
    tier: 1,
  },
  {
    id: 2,
    title: 'Rishikesh Social — Conscious Meetup',
    city: 'Rishikesh',
    state: 'Uttarakhand',
    venue: 'Aavya Wellness - Retreats, Stay, Cafe, Spa, Pottery',
    date: '23 November 2025',
    time: '6:00 PM – 9:00 PM',
    price: '₹1,500',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop',
    tier: 2,
  },
  {
    id: 3,
    title: 'Mumbai Social — Conscious Dating',
    city: 'Mumbai',
    state: 'Maharashtra',
    venue: 'TBA',
    date: '30 November 2025',
    time: '6:00 PM – 9:00 PM',
    price: '₹1,500',
    image: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=800&h=600&fit=crop',
    tier: 1,
  },
  {
    id: 4,
    title: 'Bangalore Social — Conscious Dating',
    city: 'Bangalore',
    state: 'Karnataka',
    venue: 'TBA',
    date: '7 December 2025',
    time: '6:00 PM – 9:00 PM',
    price: '₹1,500',
    image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=800&h=600&fit=crop',
    tier: 1,
  },
  {
    id: 5,
    title: 'Pune Social — Conscious Dating',
    city: 'Pune',
    state: 'Maharashtra',
    venue: 'TBA',
    date: '14 December 2025',
    time: '12:00 PM – 3:00 PM',
    price: '₹1,500',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=600&fit=crop',
    tier: 1,
  },
  {
    id: 6,
    title: 'Jaipur Social — Conscious Dating',
    city: 'Jaipur',
    state: 'Rajasthan',
    venue: 'TBA',
    date: '21 December 2025',
    time: '6:00 PM – 9:00 PM',
    price: '₹1,500',
    image: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&h=600&fit=crop',
    tier: 2,
  },
]

const cities = ['All', 'Delhi', 'Mumbai', 'Bangalore', 'Pune', 'Jaipur', 'Rishikesh']

export default function Events() {
  const [selectedCity, setSelectedCity] = useState('All')

  const filteredEvents = selectedCity === 'All' 
    ? allEvents 
    : allEvents.filter(event => event.city === selectedCity)

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-secondary to-primary/20 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Find Your Event
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Browse conscious dating events across India
          </p>
        </div>
      </section>

      {/* City Filter */}
      <section className="py-8 bg-white border-b border-border sticky top-16 z-40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {cities.map((city) => (
              <Button
                key={city}
                variant={selectedCity === city ? 'default' : 'outline'}
                onClick={() => setSelectedCity(city)}
                className={selectedCity === city ? 'gradient-primary' : ''}
              >
                {city}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {filteredEvents.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-xl text-muted-foreground">
                No events found in {selectedCity}. Check back soon!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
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
                        <div className="absolute top-4 left-4 bg-secondary text-white px-3 py-1 rounded-full text-sm">
                          Tier {event.tier}
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                          {event.title}
                        </h3>
                        <div className="space-y-2 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-2">
                            <MapPin size={16} className="text-primary" />
                            <span>{event.city}, {event.state}</span>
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
                          View Details & Book
                        </Button>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Membership CTA */}
      <section className="py-16 bg-gradient-to-br from-primary to-primary/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Want unlimited access to all events?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join our club for ₹600/month or ₹4,500/year and attend all events for free
          </p>
          <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-100">
            <Link to="/membership">Join Club Now</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}

