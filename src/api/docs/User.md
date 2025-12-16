# User


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **string** |  | [default to undefined]
**name** | **string** |  | [default to undefined]
**email** | **string** |  | [default to undefined]
**emailVerified** | **boolean** |  | [default to undefined]
**image** | **string** |  | [optional] [default to undefined]
**role** | [**UserRole**](UserRole.md) |  | [default to undefined]
**createdAt** | **string** |  | [default to undefined]
**updatedAt** | **string** |  | [default to undefined]
**banned** | **boolean** |  | [optional] [default to undefined]
**banReason** | **string** |  | [optional] [default to undefined]
**banExpires** | **string** |  | [optional] [default to undefined]
**isAnonymous** | **boolean** |  | [optional] [default to undefined]

## Example

```typescript
import { User } from './api';

const instance: User = {
    id,
    name,
    email,
    emailVerified,
    image,
    role,
    createdAt,
    updatedAt,
    banned,
    banReason,
    banExpires,
    isAnonymous,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
