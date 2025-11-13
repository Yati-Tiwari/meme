import React from "react";

export default function Search({ searchTerm, setSearchTerm }) {
  return (
    <div className="w-full max-w-md">
      <input
        type="text"
        placeholder="Search memes..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full p-3 border rounded-lg shadow focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>
  );
}
