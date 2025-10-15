# Deployment Guide for consciously.date

This document outlines the deployment process and next steps for the consciously.date platform.

## Current Status

The frontend React application has been successfully built and is ready for deployment. The application includes all core pages, components, and styling as specified in the requirements.

## What's Included

The current deployment includes a fully functional frontend with the following features:

**Pages:** Home, Events, Event Detail, Membership, About, Contact, Terms, Privacy, and Admin Dashboard

**Design:** Professional UI with brand colors (#0BD27B primary green), Inter typography, mobile-responsive layouts, and smooth animations

**Mock Data:** Sample events for Delhi and Rishikesh with realistic event information

**Interactive Elements:** City filters, ticket quantity selectors, membership plan selection, contact forms, and admin dashboard interface

## Deployment Options

### Option 1: Manus Platform (Current)

The application has been packaged for deployment on the Manus platform. To publish:

1. Click the "Publish" button in the Manus UI
2. The site will be live at the provided URL
3. Share the URL to access the deployed website

### Option 2: Vercel (Recommended for Production)

For production deployment with custom domain support:

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
cd /home/ubuntu/consciously-date
vercel --prod
```

**Custom Domain Setup:**
1. Add consciously.date domain in Vercel dashboard
2. Update DNS records as instructed by Vercel
3. SSL certificate will be automatically provisioned

### Option 3: Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Login
netlify login

# Deploy
cd /home/ubuntu/consciously-date
netlify deploy --prod --dir=dist
```

### Option 4: Traditional Hosting

Upload the contents of the `dist` folder to any static hosting provider (AWS S3, DigitalOcean Spaces, etc.)

## Backend Integration (Next Steps)

The current deployment is frontend-only with mock data. To make it fully functional, you'll need to integrate a backend. Here are the recommended steps:

### 1. Database Setup

Set up a relational database (PostgreSQL recommended) with the following tables:

- **Users** - User accounts and profiles
- **Events** - Event information
- **Cities** - City master data
- **Venues** - Venue information
- **Tickets** - Ticket records
- **Orders** - Purchase orders
- **Memberships** - Membership subscriptions
- **GuestLists** - VIP/Promoter lists
- **PromoCodes** - Discount codes

### 2. Backend API

Build a REST API or GraphQL API with the following endpoints:

**Events:**
- `GET /api/events` - List all events (with filters)
- `GET /api/events/:id` - Get event details
- `POST /api/events` - Create event (admin)
- `PUT /api/events/:id` - Update event (admin)
- `DELETE /api/events/:id` - Delete event (admin)

**Tickets:**
- `POST /api/tickets/purchase` - Purchase tickets
- `GET /api/tickets/:id` - Get ticket details
- `POST /api/tickets/validate` - Validate QR code

**Memberships:**
- `POST /api/memberships/subscribe` - Create subscription
- `GET /api/memberships/:id` - Get membership details
- `POST /api/memberships/cancel` - Cancel subscription

**Auth:**
- `POST /api/auth/send-otp` - Send OTP to email/phone
- `POST /api/auth/verify-otp` - Verify OTP and login
- `POST /api/auth/logout` - Logout

### 3. Payment Integration

**Stripe Integration:**
```javascript
// Install Stripe SDK
npm install stripe

// Create payment intent
const paymentIntent = await stripe.paymentIntents.create({
  amount: totalAmount * 100, // in paise
  currency: 'inr',
  metadata: { orderId: order.id }
})
```

**CCAvenue Integration:**
Follow CCAvenue's integration guide for India-specific payment methods (UPI, net banking, wallets)

### 4. Email Service

Set up transactional emails using SendGrid, Postmark, or AWS SES:

**Email Templates Needed:**
- Order confirmation with QR code
- Membership activation
- Event reminders (T-7, T-3, T-24, T-2 hours)
- Post-event feedback
- Renewal reminders

### 5. QR Code Generation

```javascript
// Install QR code library
npm install qrcode

// Generate QR code
const QRCode = require('qrcode')
const qrCode = await QRCode.toDataURL(ticketId)
```

### 6. Admin Authentication

Implement proper admin authentication with role-based access control (RBAC). Consider using:
- Auth0
- Firebase Authentication
- Custom JWT-based auth

### 7. Calendar Generator Implementation

Build the backend logic to generate 300+ events across cities:

```javascript
// Pseudo-code for calendar generator
function generateCalendar(startDate, endDate, cities) {
  const events = []
  for (const city of cities) {
    let currentDate = startDate
    while (currentDate <= endDate) {
      // Create event on Saturday or Sunday
      const event = {
        title: `Consciously.Date Social — ${city.name}`,
        city_id: city.id,
        date: getNextWeekend(currentDate),
        time: alternateTime(), // 6-9 PM or 12-3 PM
        price: 1500,
        capacity: 150,
        venue: 'TBA'
      }
      events.push(event)
      currentDate = addMonths(currentDate, 1)
    }
  }
  return events
}
```

## Environment Variables

Create a `.env` file for production with:

```env
# API
VITE_API_URL=https://api.consciously.date

# Stripe
VITE_STRIPE_PUBLIC_KEY=pk_live_...

# CCAvenue
VITE_CCAVENUE_MERCHANT_ID=...

# Analytics
VITE_GA_TRACKING_ID=...
```

## Performance Optimization

The current build is already optimized, but for production:

1. **Enable CDN** for static assets
2. **Implement caching** headers
3. **Add analytics** (Google Analytics, Mixpanel)
4. **Set up monitoring** (Sentry for error tracking)
5. **Configure SEO** (meta tags, sitemap, robots.txt)

## Security Considerations

Before going live with payments:

1. **SSL/TLS** - Ensure HTTPS is enabled
2. **PCI Compliance** - Use Stripe/CCAvenue for payment processing
3. **Data Protection** - Implement proper data encryption
4. **Rate Limiting** - Prevent abuse of APIs
5. **CORS** - Configure proper CORS policies
6. **Input Validation** - Sanitize all user inputs

## Testing Checklist

Before production launch:

- [ ] Test all pages on mobile devices
- [ ] Test payment flow (Stripe test mode)
- [ ] Test email delivery
- [ ] Test QR code generation and scanning
- [ ] Verify all links work correctly
- [ ] Check SEO meta tags
- [ ] Test admin dashboard functionality
- [ ] Verify Terms and Privacy pages are accurate
- [ ] Test membership subscription flow
- [ ] Verify event filtering and search

## Launch Checklist

- [ ] Domain configured (consciously.date)
- [ ] SSL certificate active
- [ ] Backend API deployed
- [ ] Database migrations run
- [ ] Payment gateways configured
- [ ] Email service configured
- [ ] Analytics tracking active
- [ ] Error monitoring active
- [ ] Admin accounts created
- [ ] Seed events loaded
- [ ] Legal pages reviewed
- [ ] Social media accounts ready

## Support & Maintenance

After launch, monitor:

1. **Uptime** - Use UptimeRobot or similar
2. **Performance** - Page load times, API response times
3. **Errors** - Server errors, payment failures
4. **User Feedback** - Collect and respond to user issues
5. **Security** - Regular security audits and updates

## Contact for Support

For questions about this deployment:
- Email: hello@consciously.date
- Phone: +91 96999 90069

---

**Good luck with the launch! 🚀**

