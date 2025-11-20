import {MapContainer, Marker, Polyline, TileLayer} from "react-leaflet";
import 'leaflet/dist/leaflet.css';
import 'leaflet-geosearch/dist/geosearch.css';
import React, {useState} from "react";
import {LatLngBoundsExpression, LatLngExpression, LatLngTuple} from "leaflet";
import MapFlyTo from "./MapFlyTo";
import MapClickEvent from "./MapClickEvent";
import {Course} from "../../types";

interface MapProps {
    newPosition: LatLngTuple,
    addingMode: boolean,
    courses: Course[],
    newCourse: Course,
    setNewCourse: (newCourse: Course) => void
}

export default function Map({ newPosition , addingMode, courses, newCourse, setNewCourse } : MapProps) {
    const [markerPosition, setMarkerPosition] = useState<LatLngTuple>(null);

    const maxBounds: LatLngBoundsExpression = [
        [48.511071957473185, 7.66312274969549],
        [48.64329300751539, 7.837764715486158]
    ];

    const handleMapClick = (position: LatLngTuple) => {
        if (addingMode) {
            setNewCourse([...newCourse, position]);
        } else {
            setMarkerPosition(position);
        }
    }

    return (
        <MapContainer maxBounds={maxBounds} className='rounded-xl h-full w-full' center={[48.583726, 7.759735]} zoom={14} maxZoom={22} scrollWheelZoom={true}>
            <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="http://localhost:8080/styles/basic-preview/{z}/{x}/{y}.png"
                minZoom={12} maxZoom={22} maxNativeZoom={19}
            />
            { markerPosition && <Marker position={markerPosition}/> }
            <MapFlyTo newPosition={newPosition}/>
            <MapClickEvent handleMapClick={handleMapClick}/>
            {
                courses && courses.map((course) => (
                    <Polyline pathOptions={{ color: 'black' }} positions={course}/>
                ))
            }
            {
                newCourse.length > 0 && <Polyline pathOptions={{ color: 'blue' }} positions={newCourse}/>
            }
        </MapContainer>
    )
}

