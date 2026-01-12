# SafetyEquipmentApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**safetyEquipmentControllerCreateV2**](#safetyequipmentcontrollercreatev2) | **POST** /v2/projects/{projectId}/safety-equipment | Crée un nouvel équipement de sécurité pour un projet spécifique.|
|[**safetyEquipmentControllerFindAllV2**](#safetyequipmentcontrollerfindallv2) | **GET** /v2/projects/{projectId}/safety-equipment | Récupère tous les équipements de sécurité d\&#39;un projet spécifique.|
|[**safetyEquipmentControllerFindOneV2**](#safetyequipmentcontrollerfindonev2) | **GET** /v2/projects/{projectId}/safety-equipment/{id} | Récupère un équipement de sécurité spécifique d\&#39;un projet.|
|[**safetyEquipmentControllerRemoveV2**](#safetyequipmentcontrollerremovev2) | **DELETE** /v2/projects/{projectId}/safety-equipment/{id} | Supprime un équipement de sécurité spécifique d\&#39;un projet.|
|[**safetyEquipmentControllerUpdateV2**](#safetyequipmentcontrollerupdatev2) | **PUT** /v2/projects/{projectId}/safety-equipment/{id} | Met à jour un équipement de sécurité spécifique d\&#39;un projet.|

# **safetyEquipmentControllerCreateV2**
> SafetyEquipment safetyEquipmentControllerCreateV2(createSafetyEquipmentDto)


### Example

```typescript
import {
    SafetyEquipmentApi,
    Configuration,
    CreateSafetyEquipmentDto
} from './api';

const configuration = new Configuration();
const apiInstance = new SafetyEquipmentApi(configuration);

let projectId: string; // (default to undefined)
let createSafetyEquipmentDto: CreateSafetyEquipmentDto; //

const { status, data } = await apiInstance.safetyEquipmentControllerCreateV2(
    projectId,
    createSafetyEquipmentDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createSafetyEquipmentDto** | **CreateSafetyEquipmentDto**|  | |
| **projectId** | [**string**] |  | defaults to undefined|


### Return type

**SafetyEquipment**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **safetyEquipmentControllerFindAllV2**
> Array<GetAllSafetyEquipmentsResponse> safetyEquipmentControllerFindAllV2()


### Example

```typescript
import {
    SafetyEquipmentApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new SafetyEquipmentApi(configuration);

let projectId: string; // (default to undefined)

const { status, data } = await apiInstance.safetyEquipmentControllerFindAllV2(
    projectId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **projectId** | [**string**] |  | defaults to undefined|


### Return type

**Array<GetAllSafetyEquipmentsResponse>**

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

# **safetyEquipmentControllerFindOneV2**
> GetSafetyEquipmentResponse safetyEquipmentControllerFindOneV2()


### Example

```typescript
import {
    SafetyEquipmentApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new SafetyEquipmentApi(configuration);

let projectId: string; // (default to undefined)
let id: string; // (default to undefined)

const { status, data } = await apiInstance.safetyEquipmentControllerFindOneV2(
    projectId,
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **projectId** | [**string**] |  | defaults to undefined|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**GetSafetyEquipmentResponse**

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

# **safetyEquipmentControllerRemoveV2**
> safetyEquipmentControllerRemoveV2()


### Example

```typescript
import {
    SafetyEquipmentApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new SafetyEquipmentApi(configuration);

let projectId: string; // (default to undefined)
let id: string; // (default to undefined)

const { status, data } = await apiInstance.safetyEquipmentControllerRemoveV2(
    projectId,
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **projectId** | [**string**] |  | defaults to undefined|
| **id** | [**string**] |  | defaults to undefined|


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
|**204** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **safetyEquipmentControllerUpdateV2**
> safetyEquipmentControllerUpdateV2(updateSafetyEquipmentDto)


### Example

```typescript
import {
    SafetyEquipmentApi,
    Configuration,
    UpdateSafetyEquipmentDto
} from './api';

const configuration = new Configuration();
const apiInstance = new SafetyEquipmentApi(configuration);

let projectId: string; // (default to undefined)
let id: string; // (default to undefined)
let updateSafetyEquipmentDto: UpdateSafetyEquipmentDto; //

const { status, data } = await apiInstance.safetyEquipmentControllerUpdateV2(
    projectId,
    id,
    updateSafetyEquipmentDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateSafetyEquipmentDto** | **UpdateSafetyEquipmentDto**|  | |
| **projectId** | [**string**] |  | defaults to undefined|
| **id** | [**string**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

