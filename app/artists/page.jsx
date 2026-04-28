'use client';

import { useEffect, useState } from "react";
import data from "@/data/artists.json";
import ArtistCard from "@/components/ArtistCard";
import FilterPanel from "@/components/FilterPanel";

export default function ArtistsPage() {
  const [filtered, setFiltered] = useState(data);
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    let filteredData = data;

    if (category) {
      filteredData = filteredData.filter((a) => a.category === category);
    }

    if (location) {
      filteredData = filteredData.filter((a) =>
        a.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    if (price) {
      filteredData = filteredData.filter((a) => parseInt(a.price) <= parseInt(price));
    }

    setFiltered(filteredData);
  }, [category, location, price]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-4">
      <h1 className="text-2xl font-bold mb-6">Browse Artists</h1>
      <FilterPanel
        category={category}
        setCategory={setCategory}
        location={location}
        setLocation={setLocation}
        price={price}
        setPrice={setPrice}
      />

      {filtered.length === 0 ? (
        <p>No artists match your filters.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filtered.map((artist) => (
            <ArtistCard
              key={artist.id}
              name={artist.name}
              category={artist.category}
              price={artist.price}
              location={artist.location}
            />
          ))}
        </div>
      )}
    </div>
  );
}
