# AltraPhotos 📸

> **Safely store, organize, and explore your HD photos and videos.**

AltraPhotos (also known as **My Photos**) is a modern, responsive web application designed for personal media library management. Built with **React 19**, **Tailwind CSS v4**, and **Vite**, it delivers a fast, sleek, and intuitive experience for browsing photography collections, organizing albums, marking favorites, and viewing high-resolution media.

---

## ✨ Features

- **🖼️ Photo & Video Gallery**: Fast and fluid grid view supporting high-definition photos and video playback with smooth hover animations.
- **📁 Albums Management**: Organize media collections into customized albums with dedicated album detail views.
- **⭐ Favorites Collection**: Quickly pin and access your favorite captures in one dedicated place.
- **🗑️ Trash & Recovery**: Soft-delete safeguards with a dedicated trash bin to restore or permanently remove items.
- **🔍 Interactive Lightbox**:
  - Full-screen media preview with zoom and backdrop blur.
  - Keyboard navigation (`Left`/`Right` arrow keys to cycle, `Esc` to close).
  - Media metadata viewer (file size, dimensions, capture date, storage).
  - Direct single-click file download.
- **🏷️ Smart Object & Scene Tags**: Integrated image recognition tags (e.g., *mountain*, *wildlife*, *adventure*, *leisure*) for content classification.
- **🔐 Authentication & Security**: Polished login and registration forms featuring responsive split-screen hero art, password visibility toggles, and protected routing.
- **🎨 Modern Design System**: Styled with Tailwind CSS v4, custom glassmorphism, fluid typography, dark-mode ready palette, and toast alerts via React Hot Toast.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend Framework** | [React 19](https://react.dev/) |
| **Routing** | [React Router v7](https://reactrouter.com/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Notifications** | [React Hot Toast](https://react-hot-toast.com/) |
| **Build Tool & Bundler** | [Vite 8](https://vite.dev/) |
| **Linter** | [Oxlint](https://oxc.rs/) |

---

## 📁 Project Structure

```text
AltraPhotos/
├── client/
│   ├── public/
│   │   ├── images/              # Sample images and video media
│   │   ├── favicon.svg          # App favicon
│   │   ├── login_ribbon.png     # Auth hero banner graphic
│   │   └── logo.png             # Application logo
│   ├── src/
│   │   ├── assets/
│   │   │   └── assets.js        # Mock data (DUMMY_MEDIA) and asset references
│   │   ├── components/
│   │   │   └── layout/
│   │   │       └── AppLayout.jsx# Global layout wrapper (Navbar & Sidebar)
│   │   ├── pages/
│   │   │   ├── AuthPage.jsx     # Login and registration page
│   │   │   ├── PhotosPage.jsx   # Main photo & video gallery
│   │   │   ├── AlbumsPage.jsx   # Albums overview
│   │   │   ├── AlbumDetailPage.jsx # Individual album view
│   │   │   ├── FavouritesPage.jsx  # Starred media gallery
│   │   │   └── TrashPage.jsx    # Deleted items recovery bin
│   │   ├── App.jsx              # Application router & route definitions
│   │   ├── index.css            # Tailwind theme, typography & custom utilities
│   │   └── main.jsx             # React entry point
│   ├── index.html               # Main HTML entry
│   ├── package.json             # Dependencies and scripts
│   └── vite.config.js           # Vite configuration with Tailwind plugin
└── .github/
    └── workflows/
        └── ci.yml               # Automated CI workflow
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (version **18.x**, **20.x**, or **22.x** recommended)
- `npm` (bundled with Node.js) or `pnpm` / `yarn`

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Maxugoski/AltraPhotos.git
   cd AltraPhotos
   ```

2. **Navigate into the client directory:**
   ```bash
   cd client
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start the local development server:**
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173`.

---

## ⌨️ Available Scripts

From inside the `client` directory:

| Command | Action |
|---|---|
| `npm run dev` | Starts the Vite development server with Hot Module Replacement (HMR) |
| `npm run build` | Compiles and bundles production-ready assets into `dist/` |
| `npm run preview` | Locally previews the production build output |
| `npm run lint` | Runs [Oxlint](https://oxc.rs/) for ultra-fast static code analysis |

---

## ⌨️ Keyboard Shortcuts (Lightbox)

| Shortcut | Action |
|---|---|
| <kbd>→</kbd> *(Right Arrow)* | Navigate to the next photo / video |
| <kbd>←</kbd> *(Left Arrow)* | Navigate to the previous photo / video |
| <kbd>Esc</kbd> | Close lightbox view |

---

## 🛡️ License

This project is licensed under the MIT License - feel free to customize and expand for your personal or commercial projects.
