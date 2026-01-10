# CreateTeamDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **string** | Nom de l\&#39;équipe. Libellé identifiant l\&#39;équipe. Doit contenir au minimum 5 caractères. @required | [default to undefined]
**members** | **Array&lt;string&gt;** | Identifiants des membres de l\&#39;équipe. Tableau contenant les identifiants des utilisateurs membres de l\&#39;équipe. @required | [default to undefined]

## Example

```typescript
import { CreateTeamDto } from './api';

const instance: CreateTeamDto = {
    name,
    members,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
