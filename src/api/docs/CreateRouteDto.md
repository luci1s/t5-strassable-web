# CreateRouteDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**startAt** | **string** | Date et heure de début de la course @required | [default to undefined]
**slowerParticipantSpeedEstimate** | **number** | Estimation de la vitesse du participant le plus lent. Vitesse estimée en km/h @required | [default to undefined]
**fasterParticipantSpeedEstimate** | **number** | Estimation de la vitesse du participant le plus rapide. Vitesse estimée en km/h. Doit être supérieure à la vitesse du participant le plus lent et au minimum 1. @required | [default to undefined]

## Example

```typescript
import { CreateRouteDto } from './api';

const instance: CreateRouteDto = {
    startAt,
    slowerParticipantSpeedEstimate,
    fasterParticipantSpeedEstimate,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
