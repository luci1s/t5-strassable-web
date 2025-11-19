import {useMap} from "react-leaflet";
import {LatLngTuple} from "leaflet";
import {useEffect} from "react";

interface MapFlyToProps {
    newPosition: LatLngTuple
}

export default function MapFlyTo({ newPosition } : MapFlyToProps): null {
    const map = useMap();

    useEffect(() => {
        if (newPosition) {
            map.flyTo(newPosition, map.getZoom(), { duration: 2 });
        }
    }, [newPosition]);

    return null;
}