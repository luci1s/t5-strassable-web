# PointToSecureApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**pointToSecureControllerCreateV2**](#pointtosecurecontrollercreatev2) | **POST** /v2/projects/{projectId}/points-to-secure | Crée un nouveau point à sécuriser pour un projet spécifique.|
|[**pointToSecureControllerFindAllV2**](#pointtosecurecontrollerfindallv2) | **GET** /v2/projects/{projectId}/points-to-secure | Récupère tous les points à sécuriser d\&#39;un projet avec filtres optionnels.|
|[**pointToSecureControllerFindOneV2**](#pointtosecurecontrollerfindonev2) | **GET** /v2/projects/{projectId}/points-to-secure/{id} | Récupère un point à sécuriser spécifique d\&#39;un projet.|
|[**pointToSecureControllerFindTileV2**](#pointtosecurecontrollerfindtilev2) | **GET** /v2/projects/{projectId}/points-to-secure/{id}/photos/{photoId} | Récupère une photo associée à un point à sécuriser. Les photos sont mises en cache pendant 24 heures côté client.|
|[**pointToSecureControllerRemoveV2**](#pointtosecurecontrollerremovev2) | **DELETE** /v2/projects/{projectId}/points-to-secure/{id} | Supprime un point à sécuriser spécifique d\&#39;un projet.|
|[**pointToSecureControllerUpdateV2**](#pointtosecurecontrollerupdatev2) | **PUT** /v2/projects/{projectId}/points-to-secure/{id} | Met à jour un point à sécuriser spécifique d\&#39;un projet.|

# **pointToSecureControllerCreateV2**
> PointToSecure pointToSecureControllerCreateV2(createPointToSecureDto)


### Example

```typescript
import {
    PointToSecureApi,
    Configuration,
    CreatePointToSecureDto
} from './api';

const configuration = new Configuration();
const apiInstance = new PointToSecureApi(configuration);

let projectId: string; // (default to undefined)
let createPointToSecureDto: CreatePointToSecureDto; //

const { status, data } = await apiInstance.pointToSecureControllerCreateV2(
    projectId,
    createPointToSecureDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createPointToSecureDto** | **CreatePointToSecureDto**|  | |
| **projectId** | [**string**] |  | defaults to undefined|


### Return type

**PointToSecure**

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

# **pointToSecureControllerFindAllV2**
> Array<GetAllPointsToSecureResponse> pointToSecureControllerFindAllV2()


### Example

```typescript
import {
    PointToSecureApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new PointToSecureApi(configuration);

let projectId: string; // (default to undefined)
let type: string; // (optional) (default to undefined)
let minLat: number; // (optional) (default to undefined)
let maxLat: number; // (optional) (default to undefined)
let minLng: number; // (optional) (default to undefined)
let maxLng: number; // (optional) (default to undefined)

const { status, data } = await apiInstance.pointToSecureControllerFindAllV2(
    projectId,
    type,
    minLat,
    maxLat,
    minLng,
    maxLng
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **projectId** | [**string**] |  | defaults to undefined|
| **type** | [**string**] |  | (optional) defaults to undefined|
| **minLat** | [**number**] |  | (optional) defaults to undefined|
| **maxLat** | [**number**] |  | (optional) defaults to undefined|
| **minLng** | [**number**] |  | (optional) defaults to undefined|
| **maxLng** | [**number**] |  | (optional) defaults to undefined|


### Return type

**Array<GetAllPointsToSecureResponse>**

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

# **pointToSecureControllerFindOneV2**
> GetPointToSecureResponse pointToSecureControllerFindOneV2()


### Example

```typescript
import {
    PointToSecureApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new PointToSecureApi(configuration);

let projectId: string; // (default to undefined)
let id: string; // (default to undefined)

const { status, data } = await apiInstance.pointToSecureControllerFindOneV2(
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

**GetPointToSecureResponse**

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

# **pointToSecureControllerFindTileV2**
> pointToSecureControllerFindTileV2()


### Example

```typescript
import {
    PointToSecureApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new PointToSecureApi(configuration);

let projectId: string; // (default to undefined)
let id: string; // (default to undefined)
let photoId: string; // (default to undefined)

const { status, data } = await apiInstance.pointToSecureControllerFindTileV2(
    projectId,
    id,
    photoId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **projectId** | [**string**] |  | defaults to undefined|
| **id** | [**string**] |  | defaults to undefined|
| **photoId** | [**string**] |  | defaults to undefined|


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

# **pointToSecureControllerRemoveV2**
> pointToSecureControllerRemoveV2()


### Example

```typescript
import {
    PointToSecureApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new PointToSecureApi(configuration);

let projectId: string; // (default to undefined)
let id: string; // (default to undefined)

const { status, data } = await apiInstance.pointToSecureControllerRemoveV2(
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

# **pointToSecureControllerUpdateV2**
> pointToSecureControllerUpdateV2(updatePointToSecureDto)


### Example

```typescript
import {
    PointToSecureApi,
    Configuration,
    UpdatePointToSecureDto
} from './api';

const configuration = new Configuration();
const apiInstance = new PointToSecureApi(configuration);

let projectId: string; // (default to undefined)
let id: string; // (default to undefined)
let updatePointToSecureDto: UpdatePointToSecureDto; //

const { status, data } = await apiInstance.pointToSecureControllerUpdateV2(
    projectId,
    id,
    updatePointToSecureDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updatePointToSecureDto** | **UpdatePointToSecureDto**|  | |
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

