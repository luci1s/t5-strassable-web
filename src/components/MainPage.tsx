import Map from "./Map";
import React, {useEffect, useState} from "react";
import {OpenStreetMapProvider} from "leaflet-geosearch";
import {SearchResult} from "leaflet-geosearch/lib/providers/provider";
import {RawResult} from "leaflet-geosearch/lib/providers/openStreetMapProvider";
import {LatLngExpression} from "leaflet";

export default function MainPage() {
    const [search, setSearch] = useState<string>('');
    const [searchResults, setSearchResults] = useState<SearchResult<RawResult>[]>();
    const [markerPosition, setMarkerPosition] = useState<LatLngExpression>([48.5734053, 7.7521113]);
    const provider = new OpenStreetMapProvider();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        fetchResults();
    }

    async function fetchResults() {
        const searchResults = await provider.search({ query: search });

        setSearchResults(searchResults);
    }

    return (
        <div className="flex w-full">
            <div className='flex flex-col items-center gap-10 w-1/2 px-2 pt-10'>
                <form className='flex gap-5 items-center w-full' onSubmit={handleSubmit}>
                    <input className='p-2 rounded-lg border-2 border-gray-300 flex-1' onChange={(e) => { setSearch(e.target.value); }} value={search} placeholder='Entrez une adresse' type='text'/>
                    <button className='bg-gray-300 p-2 rounded-lg hover:cursor-pointer hover:bg-gray-200' type='submit'>Search</button>
                </form>
                <div className='flex flex-col items-center'>
                    {searchResults && searchResults.map((result) => (
                        <button className='p-2 rounded-lg hover:cursor-pointer hover:bg-gray-200' onClick={() => { setMarkerPosition([+result.raw.lat,+result.raw.lon]) }} key={`${result.raw.place_id}`}>{result.raw.display_name}</button>
                    ))}
                </div>
            </div>
            <div className='w-1/2 min-h-screen p-10'>
                <Map markerPosition={markerPosition}/>
            </div>
        </div>
    )
}