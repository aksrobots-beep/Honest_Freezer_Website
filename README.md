# Honest Freezer

Smart vending solution website for AK Success Sdn Bhd.

## About

Honest Freezer is a smart ice cream/frozen food vending solution that enables:
- 24/7 unmanned operation
- QR code payments
- CCTV-monitored transparent transactions
- Real-time inventory management

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development
- **Tailwind CSS** for styling
- **shadcn/ui** for UI components
- **React Router** for navigation
- **EmailJS** for contact forms

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:8080`

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── assets/          # Images and static files
├── components/      # Reusable components
│   ├── ui/          # shadcn/ui components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── Layout.tsx
├── hooks/           # Custom React hooks
├── lib/             # Utilities and config
│   ├── utils.ts
│   └── emailConfig.ts
├── pages/           # Page components
│   ├── Index.tsx
│   ├── About.tsx
│   ├── Contact.tsx
│   ├── Features.tsx
│   ├── HowItWorks.tsx
│   ├── Pricing.tsx
│   ├── Product.tsx
│   └── UseCases.tsx
└── main.tsx         # App entry point
```

## Email Configuration

To enable direct email sending (without mailto fallback):

1. Create an account at [EmailJS](https://www.emailjs.com/)
2. Set up your email service and templates
3. Update `src/lib/emailConfig.ts` with your credentials

## Contact

**AK Success Sdn Bhd**
- Office: +603 8011 4848
- Mobile: +6012-206 0159
- Address: 16, Latitude, Jalan Subang 7, Taman Industri Subang, 47500 Subang Jaya, Selangor
- Website: [aksuccess.com.my](https://www.aksuccess.com.my/)

## License

© 2026 AK Success Sdn Bhd. All rights reserved.
