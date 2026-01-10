import type { LatLngBoundsExpression } from "leaflet";
import type L from "leaflet";

export async function captureMapElement(
  bounds?: LatLngBoundsExpression | null,
  mapInstance?: L.Map | null
): Promise<string | null> {
  try {
    console.log("=== DEBUT CAPTURE MAP ===");
    console.log("Bounds provided:", bounds);
    console.log("MapInstance:", mapInstance ? "Present" : "Missing");

    if (!mapInstance) {
      console.error("Map instance not provided");
      return null;
    }

    // Si des bounds sont fournis, ajuster la vue
    if (bounds) {
      console.log("Fitting map to bounds:", bounds);
      mapInstance.fitBounds(bounds, {
        padding: [100, 100],
        animate: false,
        maxZoom: 12,
      });

      // Attendre que la carte se repositionne et que les tiles se chargent
      console.log("Waiting for map to reposition...");
      await new Promise(resolve => setTimeout(resolve, 2000));
    }

    // Créer un canvas pour dessiner la carte
    const mapContainer = mapInstance.getContainer();
    const mapSize = mapInstance.getSize();

    console.log("Map size:", mapSize);

    const canvas = document.createElement('canvas');
    canvas.width = mapSize.x;
    canvas.height = mapSize.y;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      console.error("Cannot get canvas context");
      return null;
    }

    // Fond blanc
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Dessiner toutes les tiles de la carte
    const tilePane = mapContainer.querySelector('.leaflet-tile-pane') as HTMLElement;
    if (tilePane) {
      console.log("Drawing tiles...");
      const tiles = tilePane.querySelectorAll('img.leaflet-tile');
      console.log(`Found ${tiles.length} tiles`);

      tiles.forEach((tile: any) => {
        if (tile.complete && tile.naturalHeight !== 0) {
          const transform = tile.style.transform;
          const match = transform.match(/translate3d\((-?\d+)px, (-?\d+)px/);
          if (match) {
            const x = parseInt(match[1]);
            const y = parseInt(match[2]);
            try {
              ctx.drawImage(tile, x, y, 256, 256);
            } catch (e) {
              console.warn("Could not draw tile:", e);
            }
          }
        }
      });
    }

    // Dessiner les overlays (polylines, polygons, markers)
    const overlayPane = mapContainer.querySelector('.leaflet-overlay-pane') as HTMLElement;
    if (overlayPane) {
      console.log("Drawing overlays...");
      const svgs = overlayPane.querySelectorAll('svg');
      svgs.forEach((svg: any) => {
        const serializer = new XMLSerializer();
        const svgStr = serializer.serializeToString(svg);
        const img = new Image();
        const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(blob);

        img.onload = () => {
          ctx.drawImage(img, 0, 0);
          URL.revokeObjectURL(url);
        };
        img.src = url;
      });
    }

    // Attendre un peu pour que tout soit dessiné
    await new Promise(resolve => setTimeout(resolve, 500));

    const dataUrl = canvas.toDataURL('image/png', 0.95);
    console.log("Capture successful! Data URL length:", dataUrl.length);
    console.log("Data URL preview:", dataUrl.substring(0, 100));
    console.log("=== FIN CAPTURE MAP ===");

    return dataUrl;
  } catch (error) {
    console.error("=== ERROR CAPTURE MAP ===");
    console.error("Error capturing element:", error);
    console.error("Error stack:", (error as Error).stack);
    return null;
  }
}
