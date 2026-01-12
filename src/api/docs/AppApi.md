# AppApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**appControllerFindAllSafetyEquipmentTypes**](#appcontrollerfindallsafetyequipmenttypes) | **GET** /safety-equipment-types | Récupère tous les types d\&#39;équipements de sécurité disponibles.|
|[**appControllerGetIpAddress**](#appcontrollergetipaddress) | **GET** /ip | Récupère l\&#39;adresse IP du serveur.|

# **appControllerFindAllSafetyEquipmentTypes**
> Array<GetSafetyEquipmentTypeResponse> appControllerFindAllSafetyEquipmentTypes()


### Example

```typescript
import {
    AppApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AppApi(configuration);

const { status, data } = await apiInstance.appControllerFindAllSafetyEquipmentTypes();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**Array<GetSafetyEquipmentTypeResponse>**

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

# **appControllerGetIpAddress**
> appControllerGetIpAddress()


### Example

```typescript
import {
    AppApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AppApi(configuration);

const { status, data } = await apiInstance.appControllerGetIpAddress();
```

### Parameters
This endpoint does not have any parameters.


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

