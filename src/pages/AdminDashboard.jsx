import { Button } from '@/components/ui/button'
import { Calendar, Users, CreditCard, Settings, MapPin, Tag } from 'lucide-react'
import { useState } from 'react'

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    // In production, this would authenticate with backend
    if (password === 'admin123') {
      setIsAuthenticated(true)
    } else {
      alert('Invalid password')
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30">
        <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full">
          <h1 className="text-3xl font-bold mb-6 text-center">Admin Login</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Enter admin password"
              />
            </div>
            <Button type="submit" className="w-full gradient-primary">
              Login
            </Button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full bg-muted/30 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <Button variant="outline" onClick={() => setIsAuthenticated(false)}>
              Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Events</p>
                <p className="text-3xl font-bold">300+</p>
              </div>
              <Calendar className="text-primary" size={40} />
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Members</p>
                <p className="text-3xl font-bold">1,250</p>
              </div>
              <Users className="text-primary" size={40} />
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Revenue (MTD)</p>
                <p className="text-3xl font-bold">₹4.5L</p>
              </div>
              <CreditCard className="text-primary" size={40} />
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Cities Active</p>
                <p className="text-3xl font-bold">45</p>
              </div>
              <MapPin className="text-primary" size={40} />
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow p-6 mb-8">
          <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button className="gradient-primary h-20 text-lg">
              <Calendar className="mr-2" />
              Create Event
            </Button>
            <Button variant="outline" className="h-20 text-lg">
              <Users className="mr-2" />
              Manage Guest Lists
            </Button>
            <Button variant="outline" className="h-20 text-lg">
              <Tag className="mr-2" />
              Create Promo Code
            </Button>
          </div>
        </div>

        {/* Calendar Generator */}
        <div className="bg-white rounded-xl shadow p-6 mb-8">
          <h2 className="text-2xl font-bold mb-6">Calendar Generator</h2>
          <p className="text-muted-foreground mb-6">
            Bulk create events across multiple cities for the national calendar
          </p>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Start Date</label>
                <input
                  type="date"
                  className="w-full px-4 py-2 border border-border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">End Date</label>
                <input
                  type="date"
                  className="w-full px-4 py-2 border border-border rounded-lg"
                  defaultValue="2027-12-31"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Cities</label>
              <select className="w-full px-4 py-2 border border-border rounded-lg">
                <option>All Cities (Tier 1, 2, 3)</option>
                <option>Tier 1 Only</option>
                <option>Tier 2 Only</option>
                <option>Tier 3 Only</option>
                <option>Custom Selection</option>
              </select>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Frequency</label>
                <select className="w-full px-4 py-2 border border-border rounded-lg">
                  <option>1 event per city per month</option>
                  <option>2 events per city per month</option>
                  <option>Weekly</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Default Price</label>
                <input
                  type="number"
                  className="w-full px-4 py-2 border border-border rounded-lg"
                  defaultValue="1500"
                />
              </div>
            </div>
            <Button className="gradient-primary">
              Generate Calendar (Preview)
            </Button>
          </div>
        </div>

        {/* Recent Events */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-2xl font-bold mb-6">Recent Events</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div>
                <h3 className="font-semibold">INAUGURATION — Brunch Party</h3>
                <p className="text-sm text-muted-foreground">Delhi • 16 Nov 2025</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">85 / 150</p>
                <p className="text-sm text-muted-foreground">Tickets Sold</p>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div>
                <h3 className="font-semibold">Rishikesh Social — Conscious Meetup</h3>
                <p className="text-sm text-muted-foreground">Rishikesh • 23 Nov 2025</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">62 / 150</p>
                <p className="text-sm text-muted-foreground">Tickets Sold</p>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div>
                <h3 className="font-semibold">Mumbai Social — Conscious Dating</h3>
                <p className="text-sm text-muted-foreground">Mumbai • 30 Nov 2025</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">45 / 150</p>
                <p className="text-sm text-muted-foreground">Tickets Sold</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

