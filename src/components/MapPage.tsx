import Map from "./map/Map";
import React, {useState} from "react";
import {OpenStreetMapProvider} from "leaflet-geosearch";
import {SearchResult} from "leaflet-geosearch/lib/providers/provider";
import {RawResult} from "leaflet-geosearch/lib/providers/openStreetMapProvider";
import {LatLngTuple} from "leaflet";
import SearchBar from "./SearchBar";

export default function MapPage() {
    const [addingMode, setAddingMode] = useState<boolean>(false);
    const [searchResults, setSearchResults] = useState<SearchResult<RawResult>[]>();
    const [newPosition, setNewPosition] = useState<LatLngTuple>([48.5734053, 7.7521113]);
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
        <div className="flex w-full">
            <div className='flex flex-col items-center gap-10 w-1/2 px-2 pt-10'>
                <SearchBar handleSubmit={handleSubmit}/>
                <div className='flex flex-col items-center'>
                    {searchResults && searchResults.map((result) => (
                        <button className='p-2 rounded-lg hover:cursor-pointer hover:bg-gray-200' onClick={() => { setNewPosition([+result.raw.lat,+result.raw.lon]) }} key={`${result.raw.place_id}`}>{result.raw.display_name}</button>
                    ))}
                </div>
                <div className='w-full flex justify-center items-center gap-5'>
                    <p>Glissières béton armé (GBA)</p>
                    {
                        addingMode ?
                            <button onClick={() => { setAddingMode(false); }} className='w-20 bg-green-700 rounded-xl p-2 text-white hover:cursor-pointer hover:bg-green-600'>Valider</button>
                            :
                            <button onClick={() => { setAddingMode(true); }} className='w-20 bg-blue-700 rounded-xl p-2 text-white hover:cursor-pointer hover:bg-blue-600'>Ajouter</button>
                    }
                </div>
            </div>
            <div className='w-1/2 min-h-screen p-10'>
                <Map addingMode={addingMode} newPosition={newPosition}/>
            </div>
        </div>
    )
}