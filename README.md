<<<<<<< HEAD
# Meme Template Viewer 

## Project Overview
So basically, this project is a **Meme Template Viewer** which I made using **React + Vite + Tailwind CSS**.  
Teacher gave an API which returns meme templates, and I show those in cards (image on top, title below). Also added a search bar to search memes by title in real-time.

## All steps I followed (step-by-step)

> step first: I used `https://api.imgflip.com/get_memes` as the API example. 

### 1. Create project (Vite + React)
Open terminal and run:
npm create vite@latest webtest
cd webtest
When asked choose template: react (JavaScript).

Then install initial dependencies:

npm install
2. Install Tailwind + other libs
Install Tailwind and axios + other packages:

npm install -D tailwindcss postcss autoprefixer
npm install axios react-icons
npx tailwindcss init -p
This creates tailwind.config.js and postcss.config.js.

3. Edit vite.config.js
Open vite.config.js and add Tailwind plugin (I used @tailwindcss/vite):

vite.config.js:

js
Copy code
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
4. Add Tailwind directives to CSS
Edit src/index.css and add:

css
Copy code
@tailwind base;
@tailwind components;
@tailwind utilities;
Make sure index.css is imported in main.jsx.

5. Project folder structure
I used this structure:

lua
Copy code
webtest/
 ├── src/
 │   ├── App.jsx
 │   ├── main.jsx
 │   ├── index.css
 │   └── components/
 │       ├── MemeCard.jsx
 │       └── Search.jsx
 ├── package.json
 ├── vite.config.js
 └── tailwind.config.js
6. Add code files (exact code I used)
src/main.jsx
jsx
Copy code
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
src/App.jsx
jsx
Copy code
import React, { useEffect, useState } from "react";
import axios from "axios";
import MemeCard from "./components/MemeCard";
import Search from "./components/Search";

export default function App() {
  const [memes, setMemes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Replace with your teacher's API if provided
  const API_URL = "https://api.imgflip.com/get_memes";

  useEffect(() => {
    setLoading(true);
    setError(null);
    axios.get(API_URL)
      .then((res) => {
        // if API structure different, adjust here
        if (res.data && res.data.data && res.data.data.memes) {
          setMemes(res.data.data.memes);
        } else {
          // fallback: try to set raw data if structure is different
          setMemes(res.data || []);
        }
      })
      .catch((err) => {
        console.error("Error fetching API:", err);
        setError("Failed to load memes");
      })
      .finally(() => setLoading(false));
  }, []);

  const filteredMemes = memes.filter((m) =>
    String(m.name || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">Meme Template Viewer 😄</h1>

        <div className="flex justify-center mb-6">
          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </div>

        {loading && <p className="text-center text-gray-600">Loading memes...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}

        {!loading && !error && filteredMemes.length === 0 && (
          <p className="text-center text-gray-600">No memes found for "{searchTerm}"</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredMemes.map((meme) => (
            <MemeCard key={meme.id || meme.name} meme={meme} />
          ))}
        </div>
      </div>
    </div>
  );
}
src/components/MemeCard.jsx
jsx
Copy code
import React from "react";

export default function MemeCard({ meme }) {
  // some APIs use 'url' or 'image' or 'src' - handle common cases
  const imgSrc = meme.url || meme.image || meme.src || "";
  const title = meme.name || meme.title || "Untitled";

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-200">
      <img
        src={imgSrc}
        alt={title}
        className="w-full h-48 object-cover"
      />
      <div className="p-3 text-center">
        <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
      </div>
    </div>
  );
}
src/components/Search.jsx
import React from "react";

export default function Search({ searchTerm, setSearchTerm }) {
  return (
    <div className="w-full max-w-md">
      <input
        type="text"
        placeholder="Search memes..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full p-3 border border-gray-300 rounded-lg shadow-sm 
                   focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}
7. Tailwind config (example)
If tailwind.config.js was created by npx tailwindcss init -p, set content properly:

tailwind.config.js:

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
};
8. Run the project

npm run dev
Open the localhost URL shown (usually http://localhost:5173/).

Extra tips / troubleshooting (what I did when something failed)
If API returns nothing / structure differs

I first opened the API URL in browser to see JSON structure.

Then I used console.log(res.data) in useEffect to inspect.

Adjust setMemes(res.data.data.memes) to match structure (maybe res.data.templates etc).

CORS issues

If console shows CORS error, ask teacher for CORS-enabled endpoint or use a proxy (temporary). For production, server-side fix is needed.

Image not showing

Check if meme.url exists. Some APIs use different key names: image, src, url.

Page blank or React error

Check browser console for exact error. Usually missing import or wrong default export in component.

Restart dev server

If changes not reflected, stop server (Ctrl+C) and npm run dev again.

What I learned (short)
How to fetch API data in React using axios + useEffect

How to filter data with useState for search

Tailwind makes UI quick and responsive

Debugging with console.log and browser console

Next steps I might add
Loading spinner component

Error toast if API fails

Click card to open full size image or generate meme with text

Pagination or infinite scroll for large lists


=======
# web
>>>>>>> 80fddbd4318b446e4fb2851ff90f02bd05612abb
