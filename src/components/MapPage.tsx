import Map from "./map/Map";
import React, {useState} from "react";
import {LatLngTuple} from "leaflet";
import SearchBar from "./SearchBar";
import {Course} from "../types";

export default function MapPage() {
    const [addingMode, setAddingMode] = useState<boolean>(false);
    const [newPosition, setNewPosition] = useState<LatLngTuple>(null);
    const [courses, setCourses] = useState<Course[]>([]);
    const [newCourse, setNewCourse] = useState<Course>([]);

    const handleValidate = () => {
        setCourses((prev) => [...prev, newCourse]);
        setNewCourse([]);
        setAddingMode(false);
    }

    const handleCancel = () => {
        setNewCourse([]);
        setAddingMode(false);
    }

    return (
        <div className="flex w-full">
            <div className='flex flex-col items-center gap-10 w-1/2 px-2 pt-10'>
                <SearchBar setNewPosition={setNewPosition}/>
                <div className='w-full flex justify-center items-center gap-5'>
                    <p>Ajouter un parcours</p>
                    {
                        addingMode ?
                            <div className='flex gap-5'>
                                <button onClick={() => { handleCancel(); }} className='w-20 bg-red-700 rounded-xl p-2 text-white hover:cursor-pointer hover:bg-green-600'>Annuler</button>
                                <button onClick={() => { handleValidate() }} className='w-20 bg-green-700 rounded-xl p-2 text-white hover:cursor-pointer hover:bg-green-600'>Valider</button>
                            </div>
                            :
                            <button onClick={() => { setAddingMode(true); }} className='w-20 bg-blue-700 rounded-xl p-2 text-white hover:cursor-pointer hover:bg-blue-600'>Ajouter</button>
                    }
                </div>
            </div>
            <div className='w-1/2 min-h-screen p-10'>
                <Map addingMode={addingMode} newPosition={newPosition} courses={courses} newCourse={newCourse} setNewCourse={setNewCourse}/>
            </div>
        </div>
    )
}