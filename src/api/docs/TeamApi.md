# TeamApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**teamControllerCreateV2**](#teamcontrollercreatev2) | **POST** /v2/projects/{projectId}/teams | Crée une nouvelle équipe pour un projet spécifique.|
|[**teamControllerFindAllV2**](#teamcontrollerfindallv2) | **GET** /v2/projects/{projectId}/teams | Récupère toutes les équipes d\&#39;un projet spécifique.|
|[**teamControllerFindOnePlanningV2**](#teamcontrollerfindoneplanningv2) | **GET** /v2/projects/{projectId}/teams/{id}/planning | Récupère le planning d\&#39;une équipe spécifique d\&#39;un projet.|
|[**teamControllerFindOneV2**](#teamcontrollerfindonev2) | **GET** /v2/projects/{projectId}/teams/{id} | Récupère une équipe spécifique d\&#39;un projet.|
|[**teamControllerRemoveV2**](#teamcontrollerremovev2) | **DELETE** /v2/projects/{projectId}/teams/{id} | Supprime une équipe spécifique d\&#39;un projet.|
|[**teamControllerUpdateV2**](#teamcontrollerupdatev2) | **PUT** /v2/projects/{projectId}/teams/{id} | Met à jour une équipe spécifique d\&#39;un projet.|

# **teamControllerCreateV2**
> Team teamControllerCreateV2(createTeamDto)


### Example

```typescript
import {
    TeamApi,
    Configuration,
    CreateTeamDto
} from './api';

const configuration = new Configuration();
const apiInstance = new TeamApi(configuration);

let projectId: string; // (default to undefined)
let createTeamDto: CreateTeamDto; //

const { status, data } = await apiInstance.teamControllerCreateV2(
    projectId,
    createTeamDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createTeamDto** | **CreateTeamDto**|  | |
| **projectId** | [**string**] |  | defaults to undefined|


### Return type

**Team**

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

# **teamControllerFindAllV2**
> Array<Team> teamControllerFindAllV2()


### Example

```typescript
import {
    TeamApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new TeamApi(configuration);

let projectId: string; // (default to undefined)

const { status, data } = await apiInstance.teamControllerFindAllV2(
    projectId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **projectId** | [**string**] |  | defaults to undefined|


### Return type

**Array<Team>**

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

# **teamControllerFindOnePlanningV2**
> Array<ActionsAndSafetyEquipmentTypeLength> teamControllerFindOnePlanningV2()


### Example

```typescript
import {
    TeamApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new TeamApi(configuration);

let projectId: string; // (default to undefined)
let id: string; // (default to undefined)

const { status, data } = await apiInstance.teamControllerFindOnePlanningV2(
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

**Array<ActionsAndSafetyEquipmentTypeLength>**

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

# **teamControllerFindOneV2**
> GetTeamResponse teamControllerFindOneV2()


### Example

```typescript
import {
    TeamApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new TeamApi(configuration);

let projectId: string; // (default to undefined)
let id: string; // (default to undefined)

const { status, data } = await apiInstance.teamControllerFindOneV2(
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

**GetTeamResponse**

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

# **teamControllerRemoveV2**
> teamControllerRemoveV2()


### Example

```typescript
import {
    TeamApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new TeamApi(configuration);

let projectId: string; // (default to undefined)
let id: string; // (default to undefined)

const { status, data } = await apiInstance.teamControllerRemoveV2(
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

# **teamControllerUpdateV2**
> teamControllerUpdateV2(updateTeamDto)


### Example

```typescript
import {
    TeamApi,
    Configuration,
    UpdateTeamDto
} from './api';

const configuration = new Configuration();
const apiInstance = new TeamApi(configuration);

let projectId: string; // (default to undefined)
let id: string; // (default to undefined)
let updateTeamDto: UpdateTeamDto; //

const { status, data } = await apiInstance.teamControllerUpdateV2(
    projectId,
    id,
    updateTeamDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateTeamDto** | **UpdateTeamDto**|  | |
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

