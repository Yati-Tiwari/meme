import React from "react";

export default function MemeCard({ meme }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition-transform">
      <img src={meme.url} alt={meme.name} className="w-full h-48 object-cover" />
      <div className="p-3 text-center">
        <h2 className="text-lg font-semibold">{meme.name}</h2>
      </div>
    </div>
  );
}
