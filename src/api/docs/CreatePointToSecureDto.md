# CreatePointToSecureDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**point** | [**CreatePointDto**](CreatePointDto.md) | Coordonnées géographiques du point à sécuriser. Objet contenant les informations de localisation du point. @required | [default to undefined]
**safetyEquipmentTypeId** | **string** | Identifiant du type d\&#39;équipement de sécurité. Référence le type d\&#39;équipement de sécurité à installer au point. @optional | [optional] [default to undefined]
**comment** | **string** | Commentaire additionnel. Texte libre pour ajouter des précisions sur le point à sécuriser. @optional | [optional] [default to undefined]
**isTreated** | **boolean** | Indicateur de traitement du point. Spécifie si le point à sécuriser a déjà été traité ou non. @required | [default to undefined]

## Example

```typescript
import { CreatePointToSecureDto } from './api';

const instance: CreatePointToSecureDto = {
    point,
    safetyEquipmentTypeId,
    comment,
    isTreated,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
