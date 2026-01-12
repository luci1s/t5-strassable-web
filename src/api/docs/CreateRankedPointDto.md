# CreateRankedPointDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**latitude** | **number** | Latitude du point. Coordonnée géographique en degrés décimaux. @required | [default to undefined]
**longitude** | **number** | Longitude du point. Coordonnée géographique en degrés décimaux. @required | [default to undefined]
**rank** | **number** | Rang du point. Définit la position du point dans un ordre de classement. Doit être supérieur ou égal à 0. @required | [default to undefined]

## Example

```typescript
import { CreateRankedPointDto } from './api';

const instance: CreateRankedPointDto = {
    latitude,
    longitude,
    rank,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
