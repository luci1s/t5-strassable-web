# GetAllSafetyEquipmentsResponse


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **string** |  | [default to undefined]
**projectId** | **string** |  | [default to undefined]
**safetyEquipmentTypeLengthId** | **string** |  | [default to undefined]
**safetyEquipmentTypeLengthCount** | **number** |  | [default to undefined]
**setAt** | **string** |  | [optional] [default to undefined]
**unsetAt** | **string** |  | [optional] [default to undefined]
**createdAt** | **string** |  | [default to undefined]
**updatedAt** | **string** |  | [default to undefined]
**safetyEquipmentTypeLength** | [**IntersectionSafetyEquipmentTypeLengthPickTypeClass**](IntersectionSafetyEquipmentTypeLengthPickTypeClass.md) |  | [default to undefined]
**safetyEquipmentPoints** | [**Array&lt;IntersectionSafetyEquipmentPointPickTypeClass&gt;**](IntersectionSafetyEquipmentPointPickTypeClass.md) |  | [default to undefined]

## Example

```typescript
import { GetAllSafetyEquipmentsResponse } from './api';

const instance: GetAllSafetyEquipmentsResponse = {
    id,
    projectId,
    safetyEquipmentTypeLengthId,
    safetyEquipmentTypeLengthCount,
    setAt,
    unsetAt,
    createdAt,
    updatedAt,
    safetyEquipmentTypeLength,
    safetyEquipmentPoints,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
