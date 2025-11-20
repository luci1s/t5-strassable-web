import {MapContainer, Marker, TileLayer} from "react-leaflet";
import 'leaflet/dist/leaflet.css';
import 'leaflet-geosearch/dist/geosearch.css';
import React, {useState} from "react";
import {LatLngBoundsExpression, LatLngTuple} from "leaflet";
import {Equipment} from "./Equipment";
import MapFlyTo from "./MapFlyTo";
import MapClickEvent from "./MapClickEvent";

interface MapProps {
    newPosition: LatLngTuple,
    addingMode: boolean,
}

export default function Map({ newPosition , addingMode } : MapProps) {
    const [markerPosition, setMarkerPosition] = useState<LatLngTuple>(null);

    const maxBounds: LatLngBoundsExpression = [
        [48.511071957473185, 7.66312274969549],
        [48.64329300751539, 7.837764715486158]
    ];

    return (
        <MapContainer maxBounds={maxBounds} className='rounded-xl h-full w-full' center={[48.583726, 7.759735]} zoom={14} maxZoom={22} scrollWheelZoom={true}>
            <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="http://localhost:8080/styles/basic-preview/{z}/{x}/{y}.png"
                minZoom={12} maxZoom={22} maxNativeZoom={19}
            />
            { markerPosition && <Marker position={markerPosition}/> }
            <MapFlyTo newPosition={newPosition}/>
            <MapClickEvent setMarkerPosition={setMarkerPosition}/>
            <Equipment addingMode={addingMode}/>
        </MapContainer>
    )
}

