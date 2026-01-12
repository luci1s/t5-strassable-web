# GeometryApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**geometryControllerCreateV2**](#geometrycontrollercreatev2) | **POST** /v2/projects/{projectId}/geometries | Crée une nouvelle géométrie pour un projet spécifique.|
|[**geometryControllerFindAllV2**](#geometrycontrollerfindallv2) | **GET** /v2/projects/{projectId}/geometries | Récupère toutes les géométries d\&#39;un projet spécifique.|
|[**geometryControllerFindOneV2**](#geometrycontrollerfindonev2) | **GET** /v2/projects/{projectId}/geometries/{id} | Récupère une géométrie spécifique d\&#39;un projet.|
|[**geometryControllerRemoveV2**](#geometrycontrollerremovev2) | **DELETE** /v2/projects/{projectId}/geometries/{id} | Supprime une géométrie spécifique d\&#39;un projet.|
|[**geometryControllerUpdateV2**](#geometrycontrollerupdatev2) | **PUT** /v2/projects/{projectId}/geometries/{id} | Met à jour une géométrie spécifique d\&#39;un projet.|

# **geometryControllerCreateV2**
> Geometry geometryControllerCreateV2(createGeometryDto)


### Example

```typescript
import {
    GeometryApi,
    Configuration,
    CreateGeometryDto
} from './api';

const configuration = new Configuration();
const apiInstance = new GeometryApi(configuration);

let projectId: string; // (default to undefined)
let createGeometryDto: CreateGeometryDto; //

const { status, data } = await apiInstance.geometryControllerCreateV2(
    projectId,
    createGeometryDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createGeometryDto** | **CreateGeometryDto**|  | |
| **projectId** | [**string**] |  | defaults to undefined|


### Return type

**Geometry**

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

# **geometryControllerFindAllV2**
> Array<GetGeometryResponse> geometryControllerFindAllV2()


### Example

```typescript
import {
    GeometryApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new GeometryApi(configuration);

let projectId: string; // (default to undefined)

const { status, data } = await apiInstance.geometryControllerFindAllV2(
    projectId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **projectId** | [**string**] |  | defaults to undefined|


### Return type

**Array<GetGeometryResponse>**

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

# **geometryControllerFindOneV2**
> GetGeometryResponse geometryControllerFindOneV2()


### Example

```typescript
import {
    GeometryApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new GeometryApi(configuration);

let projectId: string; // (default to undefined)
let id: string; // (default to undefined)

const { status, data } = await apiInstance.geometryControllerFindOneV2(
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

**GetGeometryResponse**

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

# **geometryControllerRemoveV2**
> geometryControllerRemoveV2()


### Example

```typescript
import {
    GeometryApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new GeometryApi(configuration);

let projectId: string; // (default to undefined)
let id: string; // (default to undefined)

const { status, data } = await apiInstance.geometryControllerRemoveV2(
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

# **geometryControllerUpdateV2**
> geometryControllerUpdateV2(updateGeometryDto)


### Example

```typescript
import {
    GeometryApi,
    Configuration,
    UpdateGeometryDto
} from './api';

const configuration = new Configuration();
const apiInstance = new GeometryApi(configuration);

let projectId: string; // (default to undefined)
let id: string; // (default to undefined)
let updateGeometryDto: UpdateGeometryDto; //

const { status, data } = await apiInstance.geometryControllerUpdateV2(
    projectId,
    id,
    updateGeometryDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateGeometryDto** | **UpdateGeometryDto**|  | |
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

