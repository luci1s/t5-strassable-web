# CreateAttentionPointDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**point** | [**CreatePointDto**](CreatePointDto.md) | Coordonnées géographiques du point d\&#39;attention. Objet contenant les informations de localisation du point. @required | [default to undefined]
**description** | **string** | Description du point d\&#39;attention. Texte explicatif détaillant le point d\&#39;attention à créer. @required | [default to undefined]

## Example

```typescript
import { CreateAttentionPointDto } from './api';

const instance: CreateAttentionPointDto = {
    point,
    description,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
