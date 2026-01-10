# ActionApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**actionControllerCreateV2**](#actioncontrollercreatev2) | **POST** /v2/projects/{projectId}/safety-equipment/{safetyEquipmentId}/actions | Crée une nouvelle action pour un équipement de sécurité spécifique.|
|[**actionControllerFindAllV2**](#actioncontrollerfindallv2) | **GET** /v2/projects/{projectId}/safety-equipment/{safetyEquipmentId}/actions | Récupère toutes les actions d\&#39;un équipement de sécurité spécifique.|
|[**actionControllerFindOneV2**](#actioncontrollerfindonev2) | **GET** /v2/projects/{projectId}/safety-equipment/{safetyEquipmentId}/actions/{id} | Récupère une action spécifique d\&#39;un équipement de sécurité.|
|[**actionControllerRemoveV2**](#actioncontrollerremovev2) | **DELETE** /v2/projects/{projectId}/safety-equipment/{safetyEquipmentId}/actions/{id} | Supprime une action spécifique d\&#39;un équipement de sécurité.|
|[**actionControllerUpdateV2**](#actioncontrollerupdatev2) | **PUT** /v2/projects/{projectId}/safety-equipment/{safetyEquipmentId}/actions/{id} | Met à jour une action spécifique d\&#39;un équipement de sécurité.|

# **actionControllerCreateV2**
> actionControllerCreateV2(createActionsDto)


### Example

```typescript
import {
    ActionApi,
    Configuration,
    CreateActionsDto
} from './api';

const configuration = new Configuration();
const apiInstance = new ActionApi(configuration);

let projectId: string; // (default to undefined)
let safetyEquipmentId: string; // (default to undefined)
let createActionsDto: CreateActionsDto; //

const { status, data } = await apiInstance.actionControllerCreateV2(
    projectId,
    safetyEquipmentId,
    createActionsDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createActionsDto** | **CreateActionsDto**|  | |
| **projectId** | [**string**] |  | defaults to undefined|
| **safetyEquipmentId** | [**string**] |  | defaults to undefined|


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
|**201** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **actionControllerFindAllV2**
> Array<Action> actionControllerFindAllV2()


### Example

```typescript
import {
    ActionApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ActionApi(configuration);

let projectId: string; // (default to undefined)
let safetyEquipmentId: string; // (default to undefined)

const { status, data } = await apiInstance.actionControllerFindAllV2(
    projectId,
    safetyEquipmentId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **projectId** | [**string**] |  | defaults to undefined|
| **safetyEquipmentId** | [**string**] |  | defaults to undefined|


### Return type

**Array<Action>**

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

# **actionControllerFindOneV2**
> Action actionControllerFindOneV2()


### Example

```typescript
import {
    ActionApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ActionApi(configuration);

let projectId: string; // (default to undefined)
let safetyEquipmentId: string; // (default to undefined)
let id: string; // (default to undefined)

const { status, data } = await apiInstance.actionControllerFindOneV2(
    projectId,
    safetyEquipmentId,
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **projectId** | [**string**] |  | defaults to undefined|
| **safetyEquipmentId** | [**string**] |  | defaults to undefined|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**Action**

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

# **actionControllerRemoveV2**
> actionControllerRemoveV2()


### Example

```typescript
import {
    ActionApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new ActionApi(configuration);

let projectId: string; // (default to undefined)
let safetyEquipmentId: string; // (default to undefined)
let id: string; // (default to undefined)

const { status, data } = await apiInstance.actionControllerRemoveV2(
    projectId,
    safetyEquipmentId,
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **projectId** | [**string**] |  | defaults to undefined|
| **safetyEquipmentId** | [**string**] |  | defaults to undefined|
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

# **actionControllerUpdateV2**
> actionControllerUpdateV2(updateActionDto)


### Example

```typescript
import {
    ActionApi,
    Configuration,
    UpdateActionDto
} from './api';

const configuration = new Configuration();
const apiInstance = new ActionApi(configuration);

let projectId: string; // (default to undefined)
let safetyEquipmentId: string; // (default to undefined)
let id: string; // (default to undefined)
let updateActionDto: UpdateActionDto; //

const { status, data } = await apiInstance.actionControllerUpdateV2(
    projectId,
    safetyEquipmentId,
    id,
    updateActionDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateActionDto** | **UpdateActionDto**|  | |
| **projectId** | [**string**] |  | defaults to undefined|
| **safetyEquipmentId** | [**string**] |  | defaults to undefined|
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

