import {useMapEvents} from "react-leaflet";
import {LatLngTuple} from "leaflet";

interface MapClickEventProps {
    setMarkerPosition: (position: LatLngTuple) => void;
}

export default function MapClickEvent({ setMarkerPosition }: MapClickEventProps) : null {
    useMapEvents({
        click: (e) => {
            setMarkerPosition([e.latlng.lat, e.latlng.lng]);
        }
    })

    return null;
}