Tech Stack

React 18 + Vite
Tailwind CSS v4
Framer Motion
React Router DOM v7
Lucide React
Space Grotesk + Urbanist (Google Fonts)


Project Structure
nft-landing/
├── index.html
├── vite.config.js
├── package.json
├── src/
│   ├── main.jsx
│   ├── index.css
│   ├── App.jsx
│   ├── layouts/
│   │   └── Layout.jsx
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Countdown.jsx
│   │   └── ArtAssets.jsx
│   └── pages/
│       ├── Home.jsx
│       ├── Explore.jsx
│       └── About.jsx

Prerequisites

Node.js v18 or higher
npm v8 or higher

Check your versions:
bashnode -v
npm -v

Setup & Run Locally
Step 1 — Clone or unzip the project
bash# If using git
git clone https://github.com/Krishkumar2005/Nft-landing-page.git
cd nft-landing
bash# If using the zip file
unzip nft-landing.zip
cd nft-landing
Step 2 — Install dependencies
bashnpm install
Step 3 — Start development server
bashnpm run dev
Open your browser at: http://localhost:5173

Build for Production
bashnpm run build
Output goes into the dist/ folder. Preview the production build locally:
bashnpm run preview
