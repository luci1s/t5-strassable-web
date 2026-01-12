# UpdateGeometryDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**points** | [**Array&lt;CreateRankedPointDto&gt;**](CreateRankedPointDto.md) | Points constituant la géométrie. Liste ordonnée de points définissant la forme de la géométrie. Doit contenir au minimum 2 points. @required | [optional] [default to undefined]
**route** | [**CreateRouteDto**](CreateRouteDto.md) | Informations sur la route. Données spécifiques à une route, requises uniquement si le type est ROUTE. @optional | [optional] [default to undefined]
**name** | **string** | Nom de la géométrie. Libellé identifiant la géométrie. @required | [optional] [default to undefined]

## Example

```typescript
import { UpdateGeometryDto } from './api';

const instance: UpdateGeometryDto = {
    points,
    route,
    name,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
