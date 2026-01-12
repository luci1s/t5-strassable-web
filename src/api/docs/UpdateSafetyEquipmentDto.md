# UpdateSafetyEquipmentDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**points** | [**Array&lt;CreateRankedPointDto&gt;**](CreateRankedPointDto.md) | Points constituant l\&#39;équipement de sécurité. Tableau ordonné de points définissant l\&#39;emplacement de l\&#39;équipement. Doit contenir au minimum 1 point. @required | [optional] [default to undefined]
**safetyEquipmentTypeLengthId** | **string** | Identifiant du type de longueur d\&#39;équipement de sécurité. Référence le type et la longueur de l\&#39;équipement de sécurité à installer. @required | [optional] [default to undefined]
**setAt** | **string** | Date de mise en place de l\&#39;équipement. Date à laquelle l\&#39;équipement de sécurité est installé. @required | [optional] [default to undefined]
**unsetAt** | **string** | Date de retrait de l\&#39;équipement. Date à laquelle l\&#39;équipement de sécurité est démonté. Doit être supérieure à la date de mise en place. @required | [optional] [default to undefined]

## Example

```typescript
import { UpdateSafetyEquipmentDto } from './api';

const instance: UpdateSafetyEquipmentDto = {
    points,
    safetyEquipmentTypeLengthId,
    setAt,
    unsetAt,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
