# UpdateTeamDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**addMembers** | **Array&lt;string&gt;** |  | [default to undefined]
**removeMembers** | **Array&lt;string&gt;** |  | [default to undefined]
**name** | **string** | Nom de l\&#39;équipe. Libellé identifiant l\&#39;équipe. Doit contenir au minimum 5 caractères. @required | [optional] [default to undefined]

## Example

```typescript
import { UpdateTeamDto } from './api';

const instance: UpdateTeamDto = {
    addMembers,
    removeMembers,
    name,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
