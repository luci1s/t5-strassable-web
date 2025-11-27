// import { useState } from "react";
// import type { LatLngBoundsExpression } from "leaflet";
// import { Rectangle, useMapEvents } from "react-leaflet";
// import { SafetyEquipmentMap } from "../../data/safety-equipment";
//
// interface EquipmentProps {
//   addingMode: boolean;
// }
//
// export function Equipment({ addingMode }: EquipmentProps) {
//   const [equipmentLayer, setEquipmentLayer] =
//     useState<LatLngBoundsExpression>();
//
//   useMapEvents({
//     click: (e) => {
//       const equipmentPosition = e.latlng;
//
//       if (!equipmentPosition || gba) return null;
//
//       const layer: LatLngBoundsExpression = [
//         [equipmentPosition.lat, equipmentPosition.lng],
//         [
//           equipmentPosition.lat + gba.dimensions.width * LAT_PER_METER,
//           equipmentPosition.lng + gba.dimensions.length * LNG_PER_METER,
//         ],
//       ];
//
//       setEquipmentLayer(layer);
//     },
//   });
//
//   const LAT_PER_METER = 0.000009;
//   const LNG_PER_METER = 0.000014;
//
//   const gba = SafetyEquipmentMap["GBA"];
//
//   const blackOptions = { color: "black" };
//
//   if (!equipmentLayer) return null;
//   return <Rectangle bounds={equipmentLayer} pathOptions={blackOptions} />;
// }
