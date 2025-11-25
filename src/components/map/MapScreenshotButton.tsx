import { useMap } from "react-leaflet";
import { useEffect, useState } from "react";
import "leaflet-easyprint";
import L from "leaflet";

export default function MapScreenshotButton() {
    const map = useMap();
    const [printer, setPrinter] = useState<any>(null);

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

    const handleScreenshot = () => {
        if (printer) {
            printer.printMap('CurrentSize', 'map');
        }
    };

    return (
        <button
            onClick={handleScreenshot}
            disabled={!printer}
            style={{
                position: 'absolute',
                top: '10px',
                right: '10px',
                zIndex: 1000,
                padding: '10px',
                backgroundColor: 'white',
                border: '2px solid #ccc',
                borderRadius: '4px',
                cursor: printer ? 'pointer' : 'not-allowed',
                opacity: printer ? 1 : 0.5
            }}
        >
            📸 Capture
        </button>
    );
}
