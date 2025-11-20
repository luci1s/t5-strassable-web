import React, {useState} from "react";
import {OpenStreetMapProvider} from "leaflet-geosearch";
import {SearchResult} from "leaflet-geosearch/lib/providers/provider";
import {RawResult} from "leaflet-geosearch/lib/providers/openStreetMapProvider";
import {LatLngTuple} from "leaflet";

interface SearchBarProps {
    setNewPosition: (search: LatLngTuple) => void,
}

export default function SearchBar({ setNewPosition } : SearchBarProps) {
    const [search, setSearch] = useState<string>('');
    const [searchResults, setSearchResults] = useState<SearchResult<RawResult>[]>();

    const provider = new OpenStreetMapProvider();
    provider.searchUrl = 'http://localhost:8081/search'

    const handleSubmit = async (e: React.FormEvent, search: string) => {
        e.preventDefault();
        await fetchResults(search);
    }

    async function fetchResults(search: string) {
        const searchResults = await provider.search({ query: search });

        const filteredSearchResults = searchResults.filter((searchResult) => searchResult.raw.display_name.includes('Strasbourg'));

        setSearchResults(filteredSearchResults);
    }

    return (
        <div className='relative w-full'>
            <form className='flex gap-2 items-center w-full' onSubmit={(e) => { handleSubmit(e, search)}}>
                <input className='p-2 h-10 rounded-lg border-2 border-gray-300 flex-1' onChange={(e) => { setSearch(e.target.value); }} value={search} placeholder='Entrez une adresse' type='text'/>
                <button className='bg-gray-300 p-2 h-10 rounded-lg hover:cursor-pointer hover:bg-gray-200 px-4' type='submit'>Rechercher</button>
            </form>
            {searchResults && searchResults.length > 0 && (
                <div className='absolute top-full mt-1 w-full bg-white border-2 border-gray-300 rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto'>
                    {searchResults.map((result) => (
                        <button className='w-full p-3 text-left hover:bg-gray-100 border-b border-gray-200 last:border-b-0' onClick={() => { setNewPosition([+result.raw.lat,+result.raw.lon]); setSearchResults([]); setSearch(''); }} key={`${result.raw.place_id}`}>
                            {result.raw.display_name}
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}
