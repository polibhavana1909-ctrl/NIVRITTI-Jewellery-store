# NIVRITTI — Adorned in Heritage

A luxury South Indian wedding jewellery e-commerce frontend prototype celebrating traditional temple gold artistry and royal diamond elegance.

> **College Team Project Concept:** *"South Indian Wedding Jewelry Online: Explore, Wishlist, and Shop (EC2, DynamoDB)."*

> **Important Transparency Notice:**
> - **Brand Storytelling:** The founding year **1980** is fictional, illustrative storytelling — not a verified real-world business history.
> - **DEMO DATA:** All products, SKUs, gold rates, weights, purity labels, diamond grades, making charges, GST figures, showroom entries, and checkout orders are illustrative demo data.
> - **Concept Photography:** Included visuals are AI-generated concept jewellery images, not certified gold or real diamonds offered for commercial sale.
> - **No Real Payments / No AWS Connected Yet:** Wishlist, shopping bag, newsletter signups, and demo orders persist locally inside your browser using `localStorage`. AWS EC2 and Amazon DynamoDB integration is **planned**, not connected yet.

---

## Features Built

- **Design System:** Strict NIVRITTI luxury palette:
  - Gold & Heritage World: Deep Burgundy (`#490F20`), Dark Burgundy (`#2B0915`), Antique Gold (`#C6A15B`), Ivory (`#FAF5EB`), Cream (`#F2EBDD`), Coffee Brown (`#38221D`)
  - Royal Diamond World: Royal Navy (`#101D38`), Icy Silver (`#DCE7FF`), Soft White (`#F7F8FC`)
  - Fonts: **Cormorant Garamond** (headings) & **Manrope** (body)
- **Editorial Homepage:** Announcement bar, luxury navigation, full-screen hero (*"Jewels that carry generations."*), Gold / Diamond / Bridal signature worlds, Shop by Jewellery Category, Bestselling Creations, Interactive Three.js 3D showcase, Heritage & Craftsmanship storytelling, Newsletter signup, and Footer.
- **All 20 Jewellery Categories:**
  - *Gold Collection (9):* Temple Jewellery, Bridal Harams, Kasula Peru, Vaddanam / Oddiyanam, Traditional Bangles, Jhumkas, Chandbalis, Chandra Surya, Jada Jewellery
  - *Diamond Collection (5):* Diamond Necklaces, Diamond Earrings, Diamond Rings, Diamond Bracelets, Contemporary Diamond Sets
  - *Bridal Collection (6):* Traditional South Indian Bridal Sets, Wedding Harams, Bridal Vaddanam, Temple Jewellery Sets, Bridal Earrings, Complete Bridal Jewellery
- **Full Product Detail View:** Image gallery, SKU, purity, approximate weight, diamond information (where applicable), transparent DEMO price breakdown (metal + stones + making charges + 3% GST), Wishlist & Bag actions, and related creations.
- **Working E-Commerce Flows (localStorage):** Search overlay, collection/category/price filters, sorting, wishlist drawer, cart drawer with quantity controls & remove, demo checkout (₹0 charged), order confirmation screen, and order tracking demonstration.
- **Concept Showrooms:** Interactive selector for **Hyderabad, Chennai, Bengaluru, Vijayawada, and Tirupati** (illustrative demo info only).
- **Virtual Try-On Prototype:** Local photo upload, browser camera permission option, stylized necklace & earring overlays, manual size/position sliders, clear privacy notice, and honest limitation disclosure (automated face tracking is not implemented).
- **Interactive 3D Experience:** Lightweight **Three.js** medallion and diamond prism sculpture that responds subtly to cursor movement.

---

## Photography Status (`public/images/`)

### Already Generated & Included (6 Original Concept Images)
- `public/images/hero-editorial.jpg` — Full-screen bridal temple haram & jhumkas hero
- `public/images/gold-temple-haram.jpg` — Lakshmi temple haram on burgundy velvet
- `public/images/gold-bangles.jpg` — Stacked antique gold Nakshi bangles
- `public/images/gold-chandbalis.jpg` — Crescent antique gold Chandbalis on cream silk
- `public/images/gold-jada.jpg` — Descending bridal Jada Billa hair ornaments
- `public/images/diamond-necklace.jpg` — Royal platinum & diamond scalloped collar on royal navy velvet

### Optional Original Images to Add Later (Currently Luxury Archival Placeholders)
Because the image-generation quota was reached mid-run, the following 10 slots display bespoke matching archival illustration plates automatically. Whenever you add an original image with the exact filename below inside `public/images/`, the site will display it automatically:
1. `gold-kasula-peru.png`
2. `gold-vaddanam.png`
3. `gold-jhumkas.png`
4. `gold-chandra-surya.png`
5. `diamond-earrings.png`
6. `diamond-ring.png`
7. `diamond-bracelet.png`
8. `diamond-set.png`
9. `bridal-complete-set.png`
10. `craftsmanship-artisan.png`

---

## How to Run Locally (Beginner-Friendly Windows Steps)

1. Open **Command Prompt** or **PowerShell** inside the `NIVRITTI 1` folder.
2. Install packages (only needed once):
   ```powershell
   npm.cmd install
   ```
   *(We use `npm.cmd` because Windows PowerShell sometimes blocks `npm.ps1` by default.)*
3. Start the live local development server:
   ```powershell
   npm.cmd run dev
   ```
4. Open the URL printed in your terminal (usually `http://localhost:5173`).
5. To create a production build for hosting:
   ```powershell
   npm.cmd run build
   ```
   The finished website files will be saved in the `dist/` folder.

---

## Project Structure

```
NIVRITTI 1/
├── public/images/                # Luxury concept photography
├── docs/AWS_DYNAMODB_SCHEMA.md   # Planned AWS EC2 + DynamoDB architecture
├── src/
│   ├── components/               # Reusable React UI components
│   ├── context/StoreContext.jsx  # Central state (cart, wishlist, orders, filters)
│   ├── data/                     # Demo catalog, collections, showrooms
│   ├── services/
│   │   ├── storage.js            # Browser localStorage helper
│   │   └── api.js                # Clean layer ready for future EC2 REST API
│   ├── styles/
│   │   ├── tokens.css            # Exact brand colors & typography
│   │   ├── global.css            # Base reset, buttons, animations
│   │   └── components.css        # Responsive luxury layout styles
│   └── utils/pricing.js          # Transparent demo price breakdown calculator
├── index.html
├── vite.config.js
└── package.json
```

---

## How to Push to GitHub

1. Create a new empty repository on [github.com](https://github.com) named `nivritti-jewellery`.
2. In your project folder terminal, run:
   ```powershell
   git init
   git add .
   git commit -m "Initial commit: NIVRITTI luxury jewellery prototype"
   git branch -M main
   git remote add origin https://github.com/<YOUR-USERNAME>/nivritti-jewellery.git
   git push -u origin main
   ```

---

## Easy Ways to Share a Live Website URL

### Option A: Vercel (Fastest Free Hosting for React/Vite)
1. Sign in to [vercel.com](https://vercel.com) with GitHub.
2. Click **Add New → Project** and import your `nivritti-jewellery` repository.
3. Vercel automatically detects Vite (`Build Command: npm run build`, `Output Directory: dist`).
4. Click **Deploy** and share the generated live URL with your teammates and evaluators!

### Option B: Netlify
1. Sign in to [netlify.com](https://netlify.com) and click **Add new site → Import an existing project**.
2. Choose your GitHub repo (`Build command: npm run build`, `Publish directory: dist`).
3. Click **Deploy site**.

### Option C: AWS EC2 Deployment (Future Team Phase)
See [`docs/AWS_DYNAMODB_SCHEMA.md`](./docs/AWS_DYNAMODB_SCHEMA.md) for the planned backend server, Nginx static hosting, and Amazon DynamoDB table design.

---

## Security Checklist
- No paid APIs or external paid SDKs used.
- No passwords, API keys, or AWS credentials committed in code.
- `.gitignore` excludes `.env`, `node_modules/`, and `dist/`.
