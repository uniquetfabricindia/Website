# UNIQUE T | Archival Fashion

![UNIQUE T](public/logo/logo.jpg)

**UNIQUE T** is not just a brand; it is an architectural movement. A synthesis of urban rebellion and luxury refinement, engineered for the modern vanguard.

This Next.js application serves as the digital flagship for the UNIQUE T archive, featuring a highly interactive, premium user experience.

## ✨ Key Features

### 🔐 Advanced Authentication with OTP
- **Dual Login Modes**: Access the Vault via **Password** or **OTP** (Email/Phone).
- **Secure Signup**: Strict password policies (1 Upper, 1 Lower, 1 Number, 1 Symbol) and **Captcha** verification.
- **Real-time OTPs**: Integration with **EmailJS** to send actual verification codes to your email.
- **Profile Security**: Change your password securely with OTP verification in the **Settings** tab.

### 🤖 Intelligent Chat Assistant
- **Context-Aware AI**: The `ChatAssist` understands natural language queries.
- **Smart Filtering**: Ask for *"Men's hoodies under 2000"* or *"Red oversized tees"* to get instant, visual recommendations.
- **Order Tracking**: Check the status of your latest "curation" directly through the chat interface.

### 🎨 Premium UI/UX
- **Smooth Animations**: Powered by `Framer Motion` and `AOS` for a fluid, cinematic feel.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop explorations.
- **Dynamic Components**: Custom `OTPInput`, `Captcha`, and interactive `ProductCard` components.
- **Toast Notifications**: Elegant feedback using `sonner` for all user interactions.

## 🛠️ Technology Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand) (with Persistence)
- **Animations**: [Framer Motion](https://www.framer.com/motion/) & [AOS](https://michalsnik.github.io/aos/)
- **Forms & Validation**: [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)
- **Email Service**: [EmailJS](https://www.emailjs.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/unique-t-frontend.git
cd unique-t-frontend
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. Configure Environment Variables
Create a `.env.local` file in the root directory and add your EmailJS keys (for OTP functionality):

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

### 4. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to enter the Archive.

## 📂 Project Structure

```
unique-t/
├── app/                # Next.js App Router pages
│   ├── (auth)/         # Authentication routes (Login, Signup)
│   ├── profile/        # User profile & settings
│   ├── shop/           # Product listing pages
│   └── product/        # Product detail pages
├── components/         # Reusable UI components
│   ├── global/         # Navbar, Footer, ChatAssist using Layout
│   ├── ui/             # Buttons, Inputs, Modals (Shadcn-like)
│   └── shop/           # Product cards, Filters
├── lib/                # Utilities & Helpers
│   ├── data.ts         # Mock product data
│   ├── utils.ts        # CN helper
│   ├── email.ts        # EmailJS integration
│   └── chat-intelligence.ts # AI Logic
├── store/              # Zustand state stores
│   ├── useAuthStore.ts # Authentication logic
│   └── useOrderStore.ts# Cart & Order logic
└── public/             # Static assets (Images, Fonts)
```

## 🤝 Contributing

Contributions to the Archive are welcome. Please ensure all pull requests adhere to the **Archival Standard** (clean code, proper typing, and fluid animations).

---

* Engineered by [Harsh]*
