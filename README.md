# consciously.date

A conscious dating platform focused on IRL (in-person) meetups across India.

## 🌟 Overview

**consciously.date** is a simple, events-first dating platform that prioritizes physical meetings over endless swipes. We organize matchmaking events across India that focus on in-person connection, mindful communication, and respectful conduct.

**Tagline:** "Conscious dating. Real people. Real meetings."

**Mission:** Organize matchmaking events across India that prioritise in-person connection, mindful communication, and respectful conduct.

**USP:** Physical meetings > endless swipes. Personal matchmaking touch via curated guest lists and on-site hosts.

## 🎨 Brand & Design

- **Primary Color:** #0BD27B (sexy, confident, energetic green)
- **Secondary Color:** #0B1B14 (dark)
- **Background:** #FFFFFF (white)
- **Accent:** #111111 (black)
- **Typography:** Inter (clean, bold geometric sans)
- **Design Inspiration:** Tinder.com's simplicity + Eventbrite-style flows

## 🚀 Features

### Core MVP Features
- **Event Discovery:** Browse events by city, date, and tier
- **Ticketing:** Purchase tickets (₹1,500 standard entry)
- **Membership:** Join club for unlimited access (₹600/month or ₹4,500/year)
- **Guest Lists:** VIP/Promoter free access via whitelist
- **Admin Dashboard:** Event CRUD, calendar generator, guest list management
- **QR Ticketing:** Auto-generated QR codes for check-in

### Pages
1. **Home** - Hero, features, upcoming events
2. **Events** - Searchable event grid with city filters
3. **Event Detail** - Full event info, ticket purchase, code of conduct
4. **Membership** - Pricing plans, benefits, FAQs
5. **About** - Mission, values, how events work, code of conduct
6. **Contact** - Contact form, personal matchmaking CTA
7. **Terms** - Legal terms of use (India-specific)
8. **Privacy** - Privacy policy
9. **Admin** - Dashboard for event management

### Seed Events
1. **INAUGURATION — Brunch Party**
   - Date: 16 November 2025
   - Location: Social, Saket, Delhi
   - Time: 12:00 PM – 3:00 PM
   - Price: ₹1,500

2. **Rishikesh Social — Conscious Meetup**
   - Date: 23 November 2025
   - Location: Aavya Wellness, Tapovan, Rishikesh
   - Time: 6:00 PM – 9:00 PM
   - Price: ₹1,500

### Calendar Generator
- Pre-creates 300+ events across Tier 1, 2, 3 Indian cities
- Coverage through 31 Dec 2027
- Minimum 1 event per city per month
- Default pattern: "Consciously.Date Social — {City}"
- Saturdays 6–9 PM or Sundays Brunch 12–3 PM

## 🛠️ Tech Stack

- **Frontend:** React 18 with Vite
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **Routing:** React Router DOM
- **Payments:** Stripe + CCAvenue (to be integrated)
- **Email:** Transactional emails (to be integrated)

## 📦 Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm run dev

# Build for production
pnpm run build

# Preview production build
pnpm run preview
```

## 🎯 User Flows

1. **Browse → Event → Ticket Purchase**
   - Browse events → Select event → Choose quantity → Buy tickets → Payment → Confirmation email with QR

2. **Join Club**
   - Choose plan (Monthly/Annual) → Payment → Membership active → Free entry to all events

3. **VIP/Promoter Access**
   - Free pass via guest list validation (email/phone/OTP at check-in)

4. **Personal Matchmaking**
   - Submit form → Routed to Admin/Concierge inbox

## 🔐 Legal & Compliance

- **Entity:** consciously.date LLP (Mumbai, Maharashtra)
- **Jurisdiction:** Laws of India, courts at Mumbai
- **Age Restriction:** 18+ only
- **Role:** Connector platform only (not matrimonial/escort service)
- **Liability:** Liability-light — we connect; you choose
- **GST:** GST-ready invoices

## 📋 Code of Conduct

All events follow strict guidelines:
- Respect personal boundaries and consent
- Mindful communication and active listening
- No harassment, discrimination, or inappropriate behavior
- Follow venue rules regarding alcohol
- Opt-out always respected

**Zero Tolerance:** Violations result in immediate removal and permanent ban.

## 🎫 Pricing

- **Standard Entry:** ₹1,500 per person
- **Member Entry:** FREE (with active membership)
- **VIP/Promoter:** FREE (via guest list)
- **Monthly Membership:** ₹600/month (auto-renew)
- **Annual Membership:** ₹4,500/year (save ₹2,700)

## 📍 Cities

**Initial Launch:**
- Delhi, Rishikesh, Mumbai, Bangalore, Pune, Jaipur, Chandigarh, Ahmedabad, Hyderabad

**Expansion:**
- All Tier 1, 2, and 3 Indian cities (300+ events through 2027)

## 🔮 Future Enhancements

### Phase 2 (Post-MVP)
- [ ] Backend API with database
- [ ] User authentication (Email OTP / Phone OTP)
- [ ] Stripe + CCAvenue payment integration
- [ ] Email automation (confirmations, reminders, follow-ups)
- [ ] QR code generation and validation
- [ ] Admin authentication and role management
- [ ] Promo code system
- [ ] Member dashboard
- [ ] Post-event feedback system

### Phase 3
- [ ] Personal matchmaking algorithm
- [ ] Member-only events
- [ ] Mobile app (React Native)
- [ ] Photo gallery from events
- [ ] Community features
- [ ] Referral program

## 📞 Contact

- **Email:** hello@consciously.date
- **Phone:** +91 96999 90069
- **Website:** consciously.date

## 📄 License

© 2025 consciously.date LLP. All rights reserved.

---

**Built with ❤️ for conscious connections**

