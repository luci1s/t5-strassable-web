import React, {useState} from "react";
import {LatLngTuple} from "leaflet";

interface SearchBarProps {
    handleSubmit: (e: React.FormEvent, search: string) => void,
}

export default function SearchBar({ handleSubmit } : SearchBarProps) {
    const [search, setSearch] = useState<string>('');

    return (
        <form className='flex gap-5 items-center w-full' onSubmit={(e) => { handleSubmit(e, search)}}>
            <input className='p-2 rounded-lg border-2 border-gray-300 flex-1' onChange={(e) => { setSearch(e.target.value); }} value={search} placeholder='Entrez une adresse' type='text'/>
            <button className='bg-gray-300 p-2 rounded-lg hover:cursor-pointer hover:bg-gray-200' type='submit'>Search</button>
        </form>
    )
}
