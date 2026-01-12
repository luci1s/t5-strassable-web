# UserApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**userControllerFindOneAdminV2**](#usercontrollerfindoneadminv2) | **GET** /v2/users/admin | Récupère les informations de l\&#39;administrateur. Cet endpoint est accessible sans authentification.|

# **userControllerFindOneAdminV2**
> GetAdminResponse userControllerFindOneAdminV2()


### Example

```typescript
import {
    UserApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new UserApi(configuration);

const { status, data } = await apiInstance.userControllerFindOneAdminV2();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**GetAdminResponse**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

