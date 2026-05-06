# FreelanceIQ | Intelligent Career Command Center

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev/)

**FreelanceIQ** is a comprehensive, production-ready dashboard designed specifically for high-performing freelancers and independent consultants. It centralizes opportunity tracking, revenue management, and professional growth tools into a single, cohesive command center.

---

## 🚀 Key Features

### 1. Opportunity Pipeline (Kanban)
Manage your entire sales funnel from discovery to close.
- **7-Stage Workflow**: Discovered, Saved, Applied, Screening, Interview, Offer, and Closed.
- **Match Score Engine**: Intelligent scoring based on skill alignment and project requirements.
- **Visual Tracking**: High-contrast status indicators and platform-specific metadata.

### 2. Pro Studio
A dedicated suite for personal branding and application management.
- **Dynamic CV Tailoring**: Adapt your master resume to specific job descriptions.
- **Proposal Architect**: Generate professional, context-aware proposals and cover letters.
- **Asset Management**: Centralized repository for your professional credentials.

### 3. Revenue & Earnings Dashboard
Deep financial insights beyond simple bookkeeping.
- **Invoice Lifecycle**: Track pending, paid, and overdue payments with automated alerts.
- **Revenue Forecasting**: Data-driven income projections based on pipeline health.
- **Client Analytics**: Monitor concentration risk and effective hourly rates across your client base.

### 4. Interview Center
Prepare for every discussion with data-backed briefs.
- **Prep Briefs**: Automated company and role research.
- **Mock Q&A**: Predicted technical and behavioral questions with suggested answer structures.
- **Performance Tracking**: Log and reflect on interview outcomes to improve your conversion rate.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Runtime**: React 19
- **Styling**: Tailwind CSS 4.0
- **Iconography**: Lucide React
- **Data Visualization**: Recharts
- **Component Primitives**: Radix UI
- **Form Management**: React Hook Form & Zod
- **Type Safety**: TypeScript 5.7

---

## 📂 Project Structure

```bash
├── app/                  # Next.js App Router pages and layouts
├── components/           # Reusable UI components
│   ├── ai-studio/        # Pro Studio specific modules
│   ├── common/           # Generic components (Modals, Toasts, etc.)
│   ├── dashboard/        # Main dashboard widgets
│   ├── layout/           # Sidebar, Header, and wrappers
│   └── pipeline/         # Kanban board and opportunity cards
├── lib/                  # Utility functions and shared logic
└── public/               # Static assets
```

---

## 🏁 Getting Started

### Prerequisites
- Node.js 18.x or later
- npm / yarn / pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/freelanceiq-dashboard-ui.git
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛡️ Security & Performance

- **Optimized Assets**: Image optimization and code splitting out-of-the-box via Next.js.
- **Validation**: Robust client-side validation for all financial and application forms.
- **Accessibility**: Semantic HTML and ARIA compliance for all interactive components.

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Designed for the modern independent professional. Developed with precision.
