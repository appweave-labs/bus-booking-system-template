# Bus Booking System Template

[![Use this template](https://img.shields.io/badge/use%20this-template-blue?logo=github)](https://github.com/appweave-labs/bus-booking-system-template/generate)

A **Next.js 15** starter template for building bus booking full stack application with **TypeScript**, **Tailwind CSS**, and **Swagger UI**. This project is part of the AppWeave hiring process and is for evaluation purposes only.

## What's Included

This template provides a complete foundation with the following features already implemented:

### Core Features
- **Bus Search**: Search buses by departure/arrival cities and travel date
- **Bus Listing**: View available buses with advanced filtering options
- **Seat Selection**: Interactive seat selection interface
- **Booking Confirmation**: Passenger details form and booking confirmation
- **API Documentation**: Interactive Swagger UI for all endpoints

### Filter Options
- **Seat Types**: Normal, Semi-Sleeper, Sleeper
- **AC/Non-AC**: Climate preference filtering  
- **Departure Slots**: Morning, Afternoon, Evening, Night time slots

### Tech Stack
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4.0
- **API Docs**: Swagger UI React
- **Architecture**: Full-stack with API routes

## Quick Start

### Using This Template

#### Option 1: Use GitHub Template (Recommended)
1. Click the **"Use this template"** button above
2. Create your new repository
3. Clone your new repository locally

#### Option 2: Clone Directly
```bash
git clone https://github.com/your-username/bus-booking-system-template.git
cd bus-booking-system-template
```

### Setup & Installation

**Prerequisites:**
- Node.js 18+ 
- npm/yarn/pnpm

**Install and Run:**
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

### View API Documentation
Visit [http://localhost:3000/swagger-ui](http://localhost:3000/swagger-ui) to explore the interactive API documentation.

## 📁 Project Structure

```
src/
├── app/                          # Next.js 15 App Router
│   ├── api/                      # API Routes
│   │   ├── buses/               # Bus search endpoints
│   │   │   ├── route.ts         # GET /api/buses
│   │   │   └── [busId]/route.ts # GET /api/buses/:busId
│   │   └── bookings/            # Booking endpoints
│   │       └── route.ts         # POST /api/bookings
│   ├── buses/                   # Bus listing page
│   ├── seat-selection/          # Seat selection page
│   ├── booking-confirmation/    # Booking form page
│   ├── layout.tsx              # Root layout
│   └── page.tsx               # Home page (search form)
├── components/                 # Reusable UI components
├── types/                     # TypeScript type definitions
│   └── index.ts              # Bus, Seat, Booking interfaces
└── lib/                      # Utility functions
```

## 🛠 API Endpoints

### 1. Search Buses
**GET** `/api/buses`

**Query Parameters:**
- `departureCity` (required): Departure city
- `arrivalCity` (required): Arrival city  
- `date` (required): Travel date (YYYY-MM-DD)
- `seatType` (optional): Filter by seat type
- `isAC` (optional): true/false for AC preference
- `departureSlot` (optional): morning/afternoon/evening/night
- `page` (optional): Page number (default: 1)
- `pageSize` (optional): Results per page (default: 10)

### 2. Get Bus Details & Seats
**GET** `/api/buses/:busId`

Returns bus information with seat layout and availability.

### 3. Create Booking
**POST** `/api/bookings`

**Body:**
```json
{
  "busId": "string",
  "seats": [1, 2, 3],
  "passengerDetails": [
    {
      "name": "John Doe",
      "age": 25,
      "gender": "male"
    }
  ]
}
```



## Development Roadmap

### Template Provides
- **Complete UI Structure**: All pages and components ready
- **TypeScript Setup**: Fully typed interfaces and components  
- **API Architecture**: RESTful endpoints with OpenAPI docs
- **Modern Styling**: Tailwind CSS with responsive design
- **Development Tools**: ESLint, TypeScript compiler, hot reload

### Ready to Implement
- [ ] **Database Integration**: Connect MongoDB/PostgreSQL/Supabase
- [ ] **Real Data**: Replace mock data with database queries
- [ ] **Authentication**: User registration and login
- [ ] **Payment Integration**: Stripe/PayPal for bookings (Use Dummy Payment Gateway if Required)
- [ ] **Seat Reservation**: Real-time seat locking (2-minute timer) 
- [ ] **Deployment**: Production database and hosting setup


## Deployment Instructions


### Manual Deployment (Vercel/Netlify)
1. Connect your GitHub repository to Vercel/Netlify
2. Set build command: `npm run build`
3. Set output directory: `.next`
4. Deploy automatically on push

Note: The API routes are part of the Next.js application and will be deployed together with the frontend.

### Database Setup
1. Choose your database: MongoDB Atlas, Supabase, PostgreSQL
2. Add connection string to environment variables
3. Implement database models and queries in API routes

## Environment Variables

Create a `.env.local` file:
```env
# Database
DATABASE_URL=your_database_connection_string

# Optional API Keys
# STRIPE_SECRET_KEY=your_stripe_key
# TWILIO_API_KEY=your_twilio_key
```

## Development Commands

```bash
# Run development server
npm run dev

# Type checking
npm run build

# Linting
npm run lint

# Production build
npm run build && npm run start
```

## Architecture

This template follows Next.js 15 best practices:

- **App Router**: Latest Next.js routing system
- **TypeScript**: Full type safety throughout
- **Tailwind CSS**: Utility-first styling approach
- **API Routes**: Serverless backend functions
- **OpenAPI**: Auto-generated API documentation

Each component includes detailed TypeScript interfaces and the API routes have OpenAPI documentation for easy integration.

## License

This project is part of the AppWeave hiring process and is for evaluation purposes only. All rights reserved by AppWeave Labs Pvt Ltd.