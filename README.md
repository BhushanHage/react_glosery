# Advanced Grocery Management System

This repository contains the frontend for an **Advanced Grocery Management System** built with React and Vite. The backend directory exists but is intentionally avoided for now; focus is on the React frontend.

### Features to implement

- Product inventory management
- Category management
- Supplier management
- Billing/invoice generation
- Stock alerts for low inventory
- Dashboard analytics
- User authentication (mocked)
- Search & filtering UI components


### Tech stack

- **Frontend**: React + Vite
- **State management**: Context API (scaffolded; may be replaced by Redux later)
- **Styling**: Tailwind CSS (utilities added) / plain CSS fallback
- **Routing**: React Router DOM
- **Version control**: GitHub


### Getting started

Navigate into the frontend folder and install dependencies:

```bash
cd frontend
# install production dependencies
npm install

# add routing and styling helpers (run if not already installed)
npm install react-router-dom
npm install -D tailwindcss postcss autoprefixer
# initialize tailwind config if you skipped this step earlier
npx tailwindcss init -p
```

Start the development server:

```bash
npm run dev
```

You can build the production bundle with `npm run build`.


### Directory structure (frontend)

```
frontend/
  public/
  src/
    assets/        # static images, icons, etc.
    components/    # reusable UI pieces (Navbar, forms, etc.)
    context/       # React context providers and hooks
    pages/         # top-level routes (Dashboard, Products, etc.)
    services/      # API wrappers / mock data
    hooks/         # custom hooks
    utils/         # helper functions
    App.jsx
    main.jsx
    index.css
```

Backend code lives under `/backend` and can be enabled later when a real server is required.

---

Keep expanding components and context as features are implemented.