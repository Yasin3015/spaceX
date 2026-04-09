# Aerospace Mission Directory & Analytics Dashboard 🚀

![Aerospace Mission Directory Preview](https://space-x-ten-omega.vercel.app/opengraph-image.png)

A modern, highly responsive, and meticulously designed web application that provides a comprehensive directory of SpaceX launches, powered by the public **SpaceX REST API**. 

This application was built to demonstrate proficiency in modern frontend architecture, data fetching, global state management, and aesthetic data visualization. 

---

## 🌍 Live Demo
**[Launch the Explorer](https://space-x-ten-omega.vercel.app/)**

---

## ✨ Core Features

### 1. Mission Directory (List View)
* **Real-time Data**: Fetches and renders the complete list of SpaceX launches from `https://api.spacexdata.com/v4/launches`.
* **Multiple Viewing Modes**: Users can seamlessly toggle between a clean **Data Table** representation and a responsive **CSS Grid of Mission Cards**.
* **Client-side Filtering**: Highly optimized global state management using **Zustand** allows users to instantly toggle between *All, Upcoming, Past, Successful,* and *Failed* launches.
* **Instant Search**: A fast search bar tightly integrated with the state to filter down lists by mission name with zero lag.
* **Smart Pagination**: Full pagination controls (with page size adjustability) to efficiently manage the vast amount of flight data on the client side.

### 2. Mission Brief (Dynamic Routing)
* Deeply integrated **Next.js App Router** dynamic routes (`/launch/[id]`).
* Clicking on any launch securely transitions to an individualized mission brief page, displaying extensive targeted data (flight numbers, exact dates, mission details, and interactive webcast URLs).

### 3. Analytics Overview (Data Visualization)
* Leverages **Recharts** to compute and render a dynamic, animated **line chart** plotting the number of actual launches globally over the years.
* Reacts dynamically to API payload sizes, illustrating data density without external manual calculation.

### 4. Premium Aesthetic & UX
* Employs cutting-edge design principles including **Glassmorphism**, dark "space-themed" color palettes, smooth hover micro-animations, and fluid responsive styling using **Tailwind CSS**.
* Customized elements including a meticulously styled table slider (custom Webkit & Firefox scrollbars).
* Fully optimized **Open Graph (SEO)** meta tags for perfect link sharing.

---

## 🧠 Challenges & Creative Decisions

While building this project, several interesting challenges and creative opportunities arose, specifically since there was no predefined UI mockup:

1. **Design Without a Mockup**: Without wireframes provided, I took the initiative to design a UI that truly reflects the identity of "SpaceX" and aerospace exploration. I drew heavy inspiration from the dark vastness of space, incorporating a dark theme illuminated by neon cyan and deep indigo gradients.
2. **Immersive Animations**: To make the dashboard feel alive rather than just a static data table, I implemented:
   * A custom **Rocket Launch Animation** during the initial loading state.
   * A dynamic **CSS-only Space Background** featuring floating nebulae and star-warp effects that run smoothly via GPU acceleration without hindering core performance.
3. **Complex Responsiveness**: Building data-dense components (like the multi-column Missions Table and the Recharts Analytics graph) that remain legible on small mobile screens. This was mitigated by adding intelligent `overflow-x` scrolling mechanisms, `whitespace-nowrap` utilities, and flexible layout grids that adapt rather than break under tight viewports.

---

## 🛠️ Technology Stack

| Category         | Technology Used               |
|------------------|-------------------------------|
| **Framework**    | Next.js v15+ (App Router)     |
| **Library**      | React 19                      |
| **Language**     | TypeScript (Strict standard)  |
| **Styling**      | Tailwind CSS v4               |
| **State Mgt.**   | Zustand                       |
| **Charts/Data**  | Recharts                      |
| **Icons**        | React Icons                   |

---

## 🚀 Getting Started

If you want to run this application locally, follow these steps:

### 1. Clone the repository
```bash
git clone https://github.com/Yasin3015/spaceX.git
cd spaceX
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Start the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result. No API keys or external authentication are required.

---

## 🧑‍💻 Code Quality & Architecture

* **Decoupled Components**: UI rendering architectures (e.g., `MissionTable.tsx`, `MissionCards.tsx`, `Pagination.tsx`) are completely cleanly separated, highly reusable, and easily extensible.
* **Scalable State**: `Zustand` was intentionally selected over Context API for global filter state handling due to its lack of unnecessary re-render propagation.
* **Type Safety**: Fully typed interfaces for the SpaceX API payloads ensure robust code reliability and safe refactoring.

---

## 📁 Project Structure

The codebase follows a modular and highly scalable Next.js App Router architecture:

```text
spaceX/
├── app/                  # Next.js App Router (Pages, Layout, Global CSS)
│   ├── launch/           # Dynamic routes for individual mission briefs ([id])
│   └── globals.css       # Global Tailwind styling, animations, & custom utilities
├── components/           # Reusable, decoupled React components
│   ├── analytics/        # Recharts visualization (e.g., LaunchesPerYearChart)
│   ├── layout/           # AppHeader, IntroLoader, and core layouts
│   ├── mission/          # Domain-specific components (Cards, Table, Filters, Search)
│   └── ui/               # Reusable generic UI elements (Pagination, StatusBadge)
├── store/                # Zustand global state management
├── types/                # Strict TypeScript interfaces for SpaceX API responses
└── utils/                # Pure helper functions (date formatting, pagination logic)
```

Built with passion and stellar code limits! 🌌
