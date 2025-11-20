import React, {useState} from "react";
import {OpenStreetMapProvider} from "leaflet-geosearch";
import {SearchResult} from "leaflet-geosearch/lib/providers/provider";
import {RawResult} from "leaflet-geosearch/lib/providers/openStreetMapProvider";

interface SearchBarProps {
    setSearchResults: (search: SearchResult<RawResult>[]) => void,
}

export default function SearchBar({ setSearchResults } : SearchBarProps) {
    const [search, setSearch] = useState<string>('');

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
        <form className='flex gap-5 items-center w-full' onSubmit={(e) => { handleSubmit(e, search)}}>
            <input className='p-2 rounded-lg border-2 border-gray-300 flex-1' onChange={(e) => { setSearch(e.target.value); }} value={search} placeholder='Entrez une adresse' type='text'/>
            <button className='bg-gray-300 p-2 rounded-lg hover:cursor-pointer hover:bg-gray-200' type='submit'>Search</button>
        </form>
    )
}
