import { useMap } from "react-leaflet";
import { useEffect, useState } from "react";
import "leaflet-easyprint";
import L, {type LatLngBoundsExpression} from "leaflet";
import {useMapStore} from "@/stores/mapStore.ts";

interface MapScreenshotButtonProps {
    getCourseAndAreaBounds: () => LatLngBoundsExpression | null
    maxBounds: LatLngBoundsExpression
}

export default function MapScreenshotButton({ getCourseAndAreaBounds } : MapScreenshotButtonProps): null {
    const map = useMap();
    const [printer, setPrinter] = useState<any>(null);
    const screenshotTrigger = useMapStore((state) => state.screenshotTrigger);
    const setScreenshotTrigger = useMapStore((state) => state.setScreenshotTrigger);

    useEffect(() => {
        const printerInstance = L.easyPrint({
            hidden: true,
            exportOnly: false,
        });

        printerInstance.addTo(map);
        setPrinter(printerInstance);

        return () => {
            if (printer) {
                map.removeControl(printerInstance);
            }
        };
    }, [map]);

    useEffect(() => {
        if (screenshotTrigger > 0 && printer) {
            const bounds = getCourseAndAreaBounds();

            if (bounds) {
                map.fitBounds(bounds, { padding: [50, 50] });

                setTimeout(() => {
                    printer.printMap('CurrentSize', 'map');
                    setScreenshotTrigger(0);
                }, 500);
            } else {
                printer.printMap('CurrentSize', 'map');
                setScreenshotTrigger(0);
            }
        }
    }, [screenshotTrigger, printer]);

    return null;
}
