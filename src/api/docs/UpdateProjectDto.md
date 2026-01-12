# UpdateProjectDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **string** | Nom du projet. Doit contenir au minimum 5 caractères. @required | [optional] [default to undefined]
**teamIds** | **Array&lt;string&gt;** | Identifiants des équipes associées au projet. Tableau contenant les IDs des équipes participant au projet. @required | [optional] [default to undefined]
**startAtDate** | **string** | Date de début du projet. Date à laquelle le projet commence. @optional | [optional] [default to undefined]
**endAtDate** | **string** | Date de fin du projet. Date à laquelle le projet se termine. Doit être supérieure à la date de début. @optional | [optional] [default to undefined]

## Example

```typescript
import { UpdateProjectDto } from './api';

const instance: UpdateProjectDto = {
    name,
    teamIds,
    startAtDate,
    endAtDate,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
