import {MapContainer, Marker, TileLayer} from "react-leaflet";
import 'leaflet/dist/leaflet.css';
import 'leaflet-geosearch/dist/geosearch.css';
import React, {useState} from "react";
import {LatLngTuple} from "leaflet";
import {Equipment} from "./Equipment";
import MapFlyTo from "./MapFlyTo";
import MapClickEvent from "./MapClickEvent";

interface MapProps {
    newPosition: LatLngTuple,
    addingMode: boolean,
}

export default function Map({ newPosition , addingMode } : MapProps) {
    const [markerPosition, setMarkerPosition] = useState<LatLngTuple>([48.5734053, 7.7521113]);

    return (
        <MapContainer className='rounded-xl h-full w-full' center={[48.5734053, 7.7521113]} zoom={20} maxZoom={22} scrollWheelZoom={true}>
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="http://localhost:8080/styles/basic-preview/{z}/{x}/{y}.png"
                maxZoom={22}
                maxNativeZoom={19}
            />
            <Marker position={markerPosition}/>
            <MapFlyTo newPosition={newPosition}/>
            <MapClickEvent setMarkerPosition={setMarkerPosition}/>
            <Equipment addingMode={addingMode}/>
        </MapContainer>
    )
}

