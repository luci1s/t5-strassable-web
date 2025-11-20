import Map from "./map/Map";
import React, {useState} from "react";
import {LatLngTuple} from "leaflet";
import SearchBar from "./SearchBar";

export default function MapPage() {
    const [addingMode, setAddingMode] = useState<boolean>(false);
    const [newPosition, setNewPosition] = useState<LatLngTuple>(null);

    return (
        <div className="flex w-full">
            <div className='flex flex-col items-center gap-10 w-1/2 px-2 pt-10'>
                <SearchBar setNewPosition={setNewPosition}/>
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