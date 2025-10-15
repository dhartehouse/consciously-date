import { useParams, Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Calendar, MapPin, Users, Clock, Shield, Heart, ArrowLeft } from 'lucide-react'
import { useState } from 'react'

// Mock event data - in production, this would come from an API
const eventData = {
  1: {
    id: 1,
    title: 'INAUGURATION — Brunch Party',
    city: 'Delhi',
    state: 'Delhi',
    venue: 'Social, Saket',
    venueAddress: 'Select Citywalk Mall, Saket, New Delhi, Delhi 110017',
    date: '16 November 2025',
    time: '12:00 PM – 3:00 PM',
    price: 1500,
    capacity: 150,
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200&h=800&fit=crop',
    description: 'Join us for our grand inauguration event! A conscious brunch party where you can meet like-minded individuals in a relaxed, mindful setting. Enjoy great food, meaningful conversations, and the opportunity to make genuine connections.',
    highlights: [
      'Host-led icebreaker activities',
      '1:1 rotation windows for personal connections',
      'Complimentary brunch and beverages',
      'Curated guest list for quality interactions',
      'Professional photography',
    ],
    dressCode: 'Smart Casual',
  },
  2: {
    id: 2,
    title: 'Rishikesh Social — Conscious Meetup',
    city: 'Rishikesh',
    state: 'Uttarakhand',
    venue: 'Aavya Wellness - Retreats, Stay, Cafe, Spa, Pottery',
    venueAddress: 'Balaknath Rd, behind The Ganesha Palace, Upper Tapovan, Tapovan, Rishikesh, Uttarakhand 249192',
    venueMapLink: 'https://www.google.com/maps/place/Aavya+Wellness+-+Retreats,+Stay+,+Cafe,+Spa,+Pottery/@30.1331701,78.3187765,17z/data=!4m9!3m8!1s0x390917724172a939:0xeafd1045765e9fbe!5m2!4m1!1i2!8m2!3d30.1331701!4d78.3187765!16s%2Fg%2F11y370_tw5',
    date: '23 November 2025',
    time: '6:00 PM – 9:00 PM',
    price: 1500,
    capacity: 150,
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1200&h=800&fit=crop',
    description: 'Experience conscious dating in the spiritual heart of India. Join us for an evening of mindful connections, yoga, meditation, and meaningful conversations by the Ganges.',
    highlights: [
      'Guided meditation session',
      'Sunset yoga by the river',
      'Organic refreshments',
      'Small group activities',
      'Scenic riverside location',
    ],
    dressCode: 'Comfortable & Modest',
  },
}

export default function EventDetail() {
  const { id } = useParams()
  const event = eventData[id]
  const [ticketCount, setTicketCount] = useState(1)

  if (!event) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Event Not Found</h1>
        <Button asChild>
          <Link to="/events">Back to Events</Link>
        </Button>
      </div>
    )
  }

  const totalPrice = event.price * ticketCount

  const handleCheckout = () => {
    // In production, this would redirect to Stripe/CCAvenue
    alert(`Proceeding to checkout for ${ticketCount} ticket(s) - Total: ₹${totalPrice.toLocaleString('en-IN')}`)
  }

  return (
    <div className="w-full">
      {/* Back Button */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Button asChild variant="ghost" className="gap-2">
          <Link to="/events">
            <ArrowLeft size={20} />
            Back to Events
          </Link>
        </Button>
      </div>

      {/* Hero Image */}
      <div className="relative h-[60vh] overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{event.title}</h1>
            <div className="flex flex-wrap gap-4 text-lg">
              <div className="flex items-center gap-2">
                <MapPin size={20} />
                <span>{event.city}, {event.state}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={20} />
                <span>{event.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={20} />
                <span>{event.time}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <section>
              <h2 className="text-3xl font-bold mb-4">About This Event</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {event.description}
              </p>
            </section>

            {/* Highlights */}
            <section>
              <h2 className="text-3xl font-bold mb-4">What to Expect</h2>
              <ul className="space-y-3">
                {event.highlights.map((highlight, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Heart size={14} className="text-white" />
                    </div>
                    <span className="text-lg">{highlight}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Venue */}
            <section>
              <h2 className="text-3xl font-bold mb-4">Venue</h2>
              <div className="bg-muted/50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-2">{event.venue}</h3>
                <p className="text-muted-foreground mb-4">{event.venueAddress}</p>
                {event.venueMapLink ? (
                  <a href={event.venueMapLink} target="_blank" rel="noopener noreferrer" className="block">
                    <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-300 transition-colors cursor-pointer">
                      <div className="text-center">
                        <MapPin size={48} className="text-primary mx-auto mb-2" />
                        <p className="text-sm font-medium text-primary">View on Google Maps</p>
                      </div>
                    </div>
                  </a>
                ) : (
                  <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
                    <MapPin size={48} className="text-gray-400" />
                  </div>
                )}
              </div>
            </section>

            {/* Code of Conduct */}
            <section className="bg-primary/5 p-6 rounded-xl border border-primary/20">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <Shield size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Code of Conduct</h3>
                  <p className="text-muted-foreground mb-3">
                    All attendees must follow our conscious dating guidelines:
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Respect personal boundaries and consent at all times</li>
                    <li>• Practice mindful communication and active listening</li>
                    <li>• No harassment, discrimination, or inappropriate behavior</li>
                    <li>• Follow venue rules regarding alcohol and conduct</li>
                    <li>• Opt-out is always respected — no pressure to participate</li>
                  </ul>
                  <Link to="/about#conduct" className="text-primary hover:underline text-sm mt-3 inline-block">
                    Read full Code of Conduct →
                  </Link>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar - Ticket Purchase */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white border border-border rounded-2xl p-6 shadow-lg">
              <div className="mb-6">
                <div className="text-4xl font-bold text-primary mb-2">
                  ₹{event.price.toLocaleString('en-IN')}
                </div>
                <div className="text-sm text-muted-foreground">per person</div>
              </div>

              {/* Ticket Type */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Ticket Type</h3>
                <div className="space-y-2">
                  <div className="border border-primary bg-primary/5 rounded-lg p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-semibold">Standard Entry</div>
                        <div className="text-sm text-muted-foreground">Full access to event</div>
                      </div>
                      <div className="font-bold">₹{event.price.toLocaleString('en-IN')}</div>
                    </div>
                  </div>
                  <div className="border border-border rounded-lg p-4 bg-muted/30">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-semibold">Member Entry</div>
                        <div className="text-sm text-muted-foreground">Club members only</div>
                      </div>
                      <div className="font-bold text-primary">FREE</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="mb-6">
                <label className="font-semibold mb-3 block">Number of Tickets</label>
                <div className="flex items-center gap-4">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setTicketCount(Math.max(1, ticketCount - 1))}
                    disabled={ticketCount <= 1}
                  >
                    -
                  </Button>
                  <div className="text-2xl font-bold w-12 text-center">{ticketCount}</div>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setTicketCount(Math.min(10, ticketCount + 1))}
                    disabled={ticketCount >= 10}
                  >
                    +
                  </Button>
                </div>
              </div>

              {/* Total */}
              <div className="mb-6 p-4 bg-muted/50 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Total</span>
                  <span className="text-2xl font-bold">₹{totalPrice.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <Button
                className="w-full gradient-primary text-lg py-6 mb-4"
                onClick={handleCheckout}
              >
                Buy Tickets
              </Button>

              {/* Member CTA */}
              <div className="text-center text-sm text-muted-foreground">
                <p className="mb-2">Club members get FREE entry!</p>
                <Link to="/membership" className="text-primary hover:underline font-medium">
                  Join Club →
                </Link>
              </div>

              {/* Event Info */}
              <div className="mt-6 pt-6 border-t border-border space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Capacity</span>
                  <span className="font-medium">{event.capacity} people</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Dress Code</span>
                  <span className="font-medium">{event.dressCode}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Age Requirement</span>
                  <span className="font-medium">18+ only</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

