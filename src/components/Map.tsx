import {MapContainer, Marker, Popup, TileLayer} from "react-leaflet";
import 'leaflet/dist/leaflet.css';
import 'leaflet-geosearch/dist/geosearch.css';
import React from "react";
import {LatLngExpression} from "leaflet";

interface MapProps {
    markerPosition: LatLngExpression
}

export default function Map({ markerPosition } : MapProps) {
    return (
        <MapContainer className='rounded-xl h-full w-full' center={[48.5734053, 7.7521113]} zoom={20} maxZoom={22} scrollWheelZoom={true}>
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                maxZoom={22}
                maxNativeZoom={19}
            />
            <Marker position={markerPosition}>
                <Popup>
                    A pretty CSS3 popup. <br /> Easily customizable.
                </Popup>
            </Marker>
        </MapContainer>
    )
}