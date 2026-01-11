import { useMap } from "react-leaflet";
import { useEffect } from "react";
import { type LatLngBoundsExpression } from "leaflet";
import { useMapStore } from "@/stores/mapStore.ts";
import { captureMapElement } from "@/lib/mapCapture";

interface MapScreenshotButtonProps {
  getCourseAndAreaBounds: () => LatLngBoundsExpression | null;
}

export default function MapScreenshotEvent({
  getCourseAndAreaBounds,
}: MapScreenshotButtonProps): null {
  const map = useMap();
  const screenshotTrigger = useMapStore((state) => state.screenshotTrigger);
  const setScreenshotTrigger = useMapStore(
    (state) => state.setScreenshotTrigger
  );
  const setMapScreenshot = useMapStore((state) => state.setMapScreenshot);

  useEffect(() => {
    if (screenshotTrigger > 0) {
      const captureAndStore = async () => {
        const bounds = getCourseAndAreaBounds();
        const screenshot = await captureMapElement(bounds, map);

        if (screenshot) {
          setMapScreenshot(screenshot);
        }

        setScreenshotTrigger(0);
      };

      captureAndStore();
    }
  }, [
    screenshotTrigger,
    map,
    getCourseAndAreaBounds,
    setMapScreenshot,
    setScreenshotTrigger,
  ]);

  return null;
}
