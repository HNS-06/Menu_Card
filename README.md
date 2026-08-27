# MenuCard • Enterprise Digital Restaurant & AI Concierge Platform 🍽️✨

![Next.js](https://img.shields.io/badge/Next.js-14.2.5-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)
![Prisma](https://img.shields.io/badge/Prisma_ORM-5.22-2D3748?style=for-the-badge&logo=prisma)
![Groq AI](https://img.shields.io/badge/Groq_AI-Compound-FF4500?style=for-the-badge&logo=groq)
![Spoonacular](https://img.shields.io/badge/Spoonacular_API-Integrated-green?style=for-the-badge)

**MenuCard** is a luxury, full-stack digital restaurant operating system and QR ordering platform. Powered by the **Spoonacular Food API** for global recipe data and **Groq AI Engine** for real-time culinary concierge recommendations.

---

## 🌟 Key Features

### 📱 Customer QR Menu Experience
- **Instant Table QR Entrance**: Guests scan table QR codes (Table 01–20) to launch customized digital menus.
- **Smart Search & Multi-Criteria Filtering**: Filter dishes by category, dietary choice (*Vegetarian, Vegan, Non-Veg*), spice level (*Mild, Medium, Hot*), and maximum price.
- **🤖 Groq AI Chef Concierge ("Ask Chef AI")**: Interactive AI assistant offering food pairings, dietary advice, and embedding 1-click **ADD TO CART** dish cards directly in chat responses.
- **🌐 Multi-Language Support (i18n)**: Instant switching between **English**, **Malayalam (മലയാളം)**, **Hindi (हिन्दी)**, **Tamil (தமிழ்)**, **Spanish**, and **Arabic (العربية RTL)**.
- **🎙️ Voice Search**: Hands-free voice recognition dish search powered by Web Speech API.
- **❤️ Favorites & Dish Ratings**: Bookmark favorite dishes and submit customer reviews.
- **🔔 "Call Waiter" Instant Table Alerts**: Guests request *Drinking Water, Final Bill, Extra Cutlery, or Staff Assistance* with live kitchen alert triggers.
- **🎟️ Promo Coupons & Discounts**: Apply codes like `ROYAL20` (20% OFF) or `WELCOME50` (Flat ₹50 OFF) at checkout.
- **Receipt Print Modal**: Print or save GST tax receipts with detailed breakdown.

### 👨‍🍳 Staff & Kitchen Operations (KDS)
- **Kitchen Display System (KDS)**: Real-time Kanban board featuring *NEW ORDERS*, *PREPARING*, *READY*, and *SERVED* columns.
- **Live SSE Order Synchronization**: Real-time order status updates via Server-Sent Events (SSE) without page refreshes.
- **Waiter Alert Banner**: Top banner notification system on KDS screen for instant table assistance requests.

### 🛠️ Executive Command Center & Admin Dashboard
- **Central Operations Portal (`/`)**: 1-click launcher for all customer, staff, kitchen, POS, and admin dashboards.
- **💻 Cashier POS Terminal (`/admin/pos`)**: Fast counter-ordering interface for staff taking takeaway/dine-in orders with bill printing.
- **🍲 Spoonacular API Recipe Importer (`/admin/import`)**: 1-click import of recipes, high-res photos, ingredients, and nutrition macros (**Calories, Protein, Carbs, Fat**).
- **📋 Menu & Sold-Out Manager (`/admin/menu`)**: 1-click availability toggling, price editing, variants, and addons management.
- **🔳 Dynamic Table QR Code Generator (`/admin/qrcodes`)**: Generate, view, and download printable QR codes for tables.
- **📅 Table Reservation Hub (`/reservation` & `/admin/reservations`)**: Online customer table booking and admin booking confirmation portal.
- **📊 Business Analytics (`/admin/analytics`)**: Live revenue tracking, order metrics, most ordered dishes, and category breakdown.
- **🎨 Brand & Theme Customizer (`/admin/settings`)**: Customize restaurant profile, cover photos, tax rates %, currency, and themes.

---

## 🛠️ Tech Stack & Architecture

- **Frontend & App Framework**: Next.js 14 (App Router), React 18, Tailwind CSS, Lucide Icons.
- **Database & ORM**: SQLite + Prisma ORM.
- **AI Engine**: Groq AI API (`groq/compound` model).
- **Food Data Engine**: Spoonacular Food & Recipe REST API.
- **Real-Time Pipeline**: Server-Sent Events (SSE) + EventSource API.
- **QR Code Generation**: Client-side dynamic QR canvas engine (`qrcode`).

---

## 📁 Repository Structure

```
MenuCard/
├── prisma/
│   ├── schema.prisma           # Prisma Database Models (FoodItem, Order, Category, Coupon, TableAlert, TableReservation, Review)
│   └── seed.ts                 # Database seed script with 30+ rich dishes
├── src/
│   ├── app/
│   │   ├── page.tsx            # Executive Command Center Portal
│   │   ├── menu/               # Customer Web Menu & Table QR page
│   │   ├── cart/               # Cart checkout & coupon discount engine
│   │   ├── order/[id]/         # Real-time order tracker & printable GST receipt
│   │   ├── kitchen/            # Kitchen Display System (KDS)
│   │   ├── reservation/        # Online Table Booking page
│   │   ├── admin/
│   │   │   ├── page.tsx        # Admin Dashboard
│   │   │   ├── menu/           # Menu & Sold-Out Manager
│   │   │   ├── orders/         # Live Order Tracker
│   │   │   ├── pos/            # POS Cashier Counter Terminal
│   │   │   ├── import/         # Spoonacular Dish Importer
│   │   │   ├── qrcodes/        # Dynamic QR Code Generator
│   │   │   ├── reservations/   # Admin Reservations Manager
│   │   │   ├── analytics/      # Analytics & Revenue Metrics
│   │   │   └── settings/       # Restaurant Profile & Theme Customizer
│   │   └── api/                # API Endpoints (items, orders, stream, coupons, alerts, reviews, reservations, ai-chef, spoonacular)
│   ├── components/             # Reusable UI components (customer, kitchen, admin)
│   ├── context/                # Global Providers (CartContext, ThemeContext, FavoritesContext, LanguageContext)
│   └── lib/                    # Helpers (prisma.ts, utils.ts, spoonacular.ts)
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm or yarn / pnpm

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/HNS-06/Menu_Card.git
   cd Menu_Card
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables (`.env`)**:
   ```bash
   GROQ_API_KEY=your_groq_api_key_here
   SPOONACULAR_API_KEY=your_spoonacular_api_key_here
   ```

4. **Database Setup & Seeding**:
   ```bash
   npx prisma db push
   npx prisma db seed
   ```

5. **Run the Development Server**:
   ```bash
   npm run dev
   ```

6. **Open in Browser**:
   - 🌐 **Command Center Portal**: [http://localhost:3000](http://localhost:3000)
   - 📱 **Customer Web Menu**: [http://localhost:3000/menu](http://localhost:3000/menu)
   - 🪑 **Table 05 QR Entrance**: [http://localhost:3000/menu/table/05](http://localhost:3000/menu/table/05)
   - 👨‍🍳 **Kitchen Display (KDS)**: [http://localhost:3000/kitchen](http://localhost:3000/kitchen)
   - 💻 **Cashier POS Terminal**: [http://localhost:3000/admin/pos](http://localhost:3000/admin/pos)
   - 🍲 **Spoonacular Importer**: [http://localhost:3000/admin/import](http://localhost:3000/admin/import)

---

## 📜 License

This project is licensed under the MIT License.
