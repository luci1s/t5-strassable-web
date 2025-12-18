import React, { useState } from "react";
import { OpenStreetMapProvider } from "leaflet-geosearch";
import type { SearchResult } from "leaflet-geosearch/lib/providers/provider.js";
import type { RawResult } from "leaflet-geosearch/lib/providers/openStreetMapProvider.js";
import type { LatLngTuple } from "leaflet";
import type { LocalRawResult } from '@/providers/LocalAddressProvider';
import LocalAddressProvider from "@/providers/LocalAddressProvider";

interface SearchBarProps {
  searchPosition: LatLngTuple | null;
  setSearchPosition: (search: LatLngTuple | null) => void;
}

export default function SearchBar({
  setSearchPosition,
  searchPosition,
}: SearchBarProps) {
  const [search, setSearch] = useState<string>("");
  const [searchResults, setSearchResults] =
    useState<SearchResult<LocalRawResult>[]>();

const provider = new LocalAddressProvider(
  'http://localhost:8020/v1/address/search',
);
  provider.searchUrl = "http://localhost:8020/v1/address/search";
  //provider.searchUrl = "http://localhost:8081/search";

  const handleSubmit = async (e: React.FormEvent, search: string) => {
    e.preventDefault();
    await fetchResults(search);
  };

  async function fetchResults(search: string) {
    const searchResults = await provider.search({ query: search });

    const filteredSearchResults = searchResults.filter((searchResult) =>
      searchResult.raw.display_name.includes("Strasbourg")
    );

    setSearchResults(filteredSearchResults);
  }

  return (
    <div className="relative w-full">
      <form
        className="flex w-full items-center gap-2"
        onSubmit={(e) => {
          handleSubmit(e, search);
        }}
      >
        <input
          className="h-10 flex-1 rounded-lg border-2 border-gray-300 p-2"
          onChange={(e) => {
            setSearch(e.target.value);
          }}
          value={search}
          placeholder="Entrez une adresse"
          type="text"
        />
        {searchPosition ? (
          <button
            className="h-10 rounded-lg bg-gray-300 p-2 px-4 hover:cursor-pointer hover:bg-gray-200"
            onClick={() => setSearchPosition(null)}
          >
            Annuler
          </button>
        ) : (
          <button
            className="h-10 rounded-lg bg-gray-300 p-2 px-4 hover:cursor-pointer hover:bg-gray-200"
            type="submit"
          >
            Rechercher
          </button>
        )}
      </form>
      {searchResults && searchResults.length > 0 && (
        <div className="absolute top-full z-50 mt-1 max-h-96 w-full overflow-y-auto rounded-lg border-2 border-gray-300 bg-white shadow-lg">
          {searchResults.map((result) => (
            <button
              className="w-full border-b border-gray-200 p-3 text-left last:border-b-0 hover:bg-gray-100"
              onClick={() => {
                setSearchPosition([+result.raw.lat, +result.raw.lon]);
                setSearchResults([]);
                setSearch("");
              }}
              key={`${result.raw.place_id}`}
            >
              {result.raw.display_name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
