import React, { useEffect, useState } from "react";
import MemeCard from "./components/MemeCard";
import Search from "./components/Search";
import axios from "axios";

export default function App() {
  const [memes, setMemes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const API_URL = "https://api.imgflip.com/get_memes";

  useEffect(() => {
    axios.get(API_URL).then((res) => {
      if (res.data.success) {
        setMemes(res.data.data.memes);
      }
    });
  }, []);

  // filter memes according to search input
  const filteredMemes = memes.filter((meme) =>
    meme.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6 text-blue-600">Meme Template Viewer </h1>

      {/* search bar component */}
      <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      {/* meme cards grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
        {filteredMemes.map((meme) => (
          <MemeCard key={meme.id} meme={meme} />
        ))}
      </div>
    </div>
  );
}
