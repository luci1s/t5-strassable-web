import type { LatLngBoundsExpression } from "leaflet";
import type L from "leaflet";
import { SimpleMapScreenshoter } from "leaflet-simple-map-screenshoter";

export async function captureMapElement(
  bounds?: LatLngBoundsExpression | null,
  mapInstance?: L.Map | null
): Promise<string | null> {
  try {
    if (!mapInstance) {
      return null;
    }

    if (bounds) {
      mapInstance.fitBounds(bounds, {
        padding: [100, 100],
        animate: false,
        maxZoom: 14,
      });
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    await new Promise(resolve => setTimeout(resolve, 2000));

    const screenshoter = new SimpleMapScreenshoter({
      hideElementsWithSelectors: [
        '.leaflet-control-zoom',
        '.leaflet-control-attribution',
        '.leaflet-control'
      ],
      hidden: true
    });

    screenshoter.addTo(mapInstance);

    const result = await screenshoter.takeScreen('blob', {
      caption: null,
      mimeType: 'image/png'
    });

    if (!(result instanceof Blob)) {
      throw new Error("Failed to capture screenshot");
    }

    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(result);
    });

    mapInstance.removeControl(screenshoter);

    return dataUrl;
  } catch (error) {
    return null;
  }
}
