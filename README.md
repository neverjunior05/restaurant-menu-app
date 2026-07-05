# 🔥 Sage & Ember — Restaurant Menu & Order Builder

A polished, photography-led restaurant menu web app with live category navigation, dietary filters, and an interactive order builder. Built with **React**, **Vite**, **TypeScript**, and **Tailwind CSS**.

![Tech](https://img.shields.io/badge/React-19-61dafb) ![Vite](https://img.shields.io/badge/Vite-7-646cff) ![Tailwind](https://img.shields.io/badge/Tailwind-4-38bdf8) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6)

---

## ✨ Features

- **Cinematic hero** — Full-height atmospheric header with an editorial title and smooth-scroll CTA.
- **Real food photography** — Every dish is presented with a high-quality image, hover zoom, and a "Chef's Pick" badge on featured items.
- **Category navigation with scroll-spy** — The sticky nav auto-highlights the current section as you scroll, and category chips smooth-scroll to their sections.
- **Dietary filters** — Filter the menu by Vegetarian, Vegan, Gluten-Free, Spicy, Nut-Free, and Dairy-Free. Each card shows compact dietary tokens (`VG / GF / DF`).
- **Interactive order builder** — Add/remove items with per-item quantity steppers. The cart shows photo thumbnails, a live subtotal, tax, total, and an estimated prep time.
- **Responsive layout** — Sticky order sidebar on desktop; a slide-up drawer with a floating cart bar on mobile.
- **Pre-populated menu** — 17 sample dishes across 5 categories, ready out of the box.

---

## 🛠️ Tech Stack

| Layer      | Technology                     |
| ---------- | ------------------------------ |
| Framework  | React 19                       |
| Build tool | Vite 7                         |
| Language   | TypeScript                     |
| Styling    | Tailwind CSS 4                 |
| Fonts      | Fraunces (serif) + Inter (sans)|
| Utilities  | clsx + tailwind-merge (`cn`)   |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev

# Build for production
npm run build

# Preview the production build
npm run preview
```

The dev server runs at `http://localhost:5173` by default.

---

## 📁 Project Structure

```
.
├── index.html                    # HTML entry point (page title)
├── src/
│   ├── App.tsx                   # Main app: hero, nav, filters, layout
│   ├── main.tsx                  # React root
│   ├── index.css                 # Tailwind import + font config
│   ├── menuData.ts               # Menu items, categories, dietary metadata
│   ├── components/
│   │   ├── MenuItemCard.tsx      # Image-forward dish card
│   │   ├── OrderBuilder.tsx      # Cart / order summary
│   │   └── DietBadge.tsx         # Compact dietary token
│   └── utils/
│       └── cn.ts                 # className merge helper
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## 🍽️ Customizing the Menu

All menu content lives in [`src/menuData.ts`](src/menuData.ts).

### Add or edit a dish

```ts
{
  id: "m5",
  name: "Truffle Gnocchi",
  description: "Pillowy potato gnocchi, black truffle, parmesan.",
  price: 26,
  category: "mains",              // must match a category id
  diets: ["vegetarian"],         // any of the Diet types
  popular: true,                 // optional — shows "Chef's Pick" badge
  image: img("https://.../photo.jpeg"),
}
```

### Add a category

```ts
export const categories: Category[] = [
  // ...
  { id: "sides", name: "Sides", tagline: "Perfect companions" },
];
```

### Available dietary types

```ts
"vegetarian" | "vegan" | "gluten-free" | "spicy" | "nut-free" | "dairy-free"
```

---

## ⚙️ Configuration Notes

- **Tax rate** — Adjust `TAX_RATE` in [`src/components/OrderBuilder.tsx`](src/components/OrderBuilder.tsx).
- **Fonts** — Configured via Google Fonts import and the `@theme` block in [`src/index.css`](src/index.css).
- **Images** — Sample photos are served from Pexels via URL. Swap the `image` fields in `menuData.ts` to use your own.

---

## 📸 Image Credits

Sample food and interior photography sourced from [Pexels](https://www.pexels.com) under the Pexels License.

---

## 📄 License

This project is provided as a demo template. Sample content is fictional.

© 2026 Sage & Ember.
