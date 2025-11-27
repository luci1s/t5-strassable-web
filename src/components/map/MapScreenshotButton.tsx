import { useMap } from "react-leaflet";
import { useEffect, useState } from "react";
import "leaflet-easyprint";
import L from "leaflet";
import {useMapStore} from "@/stores/mapStore.ts";

export default function MapScreenshotButton(): null {
    const map = useMap();
    const [printer, setPrinter] = useState<any>(null);
    const screenshotTrigger = useMapStore((state) => state.screenshotTrigger);

    useEffect(() => {
        const printerInstance = L.easyPrint({
            hidden: true,
            exportOnly: true,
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
            printer.printMap('CurrentSize', 'map');
        }
    }, [screenshotTrigger, printer]);

    return null;
}
