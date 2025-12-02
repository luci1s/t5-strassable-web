# PointApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**pointControllerCreateV1**](#pointcontrollercreatev1) | **POST** /v1/projects/{projectId}/geometries/{geometryId}/points | |
|[**pointControllerFindAllV1**](#pointcontrollerfindallv1) | **GET** /v1/projects/{projectId}/geometries/{geometryId}/points | |
|[**pointControllerFindOneV1**](#pointcontrollerfindonev1) | **GET** /v1/projects/{projectId}/geometries/{geometryId}/points/{id} | |
|[**pointControllerRemoveV1**](#pointcontrollerremovev1) | **DELETE** /v1/projects/{projectId}/geometries/{geometryId}/points/{id} | |
|[**pointControllerUpdateV1**](#pointcontrollerupdatev1) | **PATCH** /v1/projects/{projectId}/geometries/{geometryId}/points/{id} | |

# **pointControllerCreateV1**
> Point pointControllerCreateV1(createPointDto)


### Example

```typescript
import {
    PointApi,
    Configuration,
    CreatePointDto
} from './api';

const configuration = new Configuration();
const apiInstance = new PointApi(configuration);

let projectId: string; // (default to undefined)
let geometryId: string; // (default to undefined)
let createPointDto: CreatePointDto; //

const { status, data } = await apiInstance.pointControllerCreateV1(
    projectId,
    geometryId,
    createPointDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createPointDto** | **CreatePointDto**|  | |
| **projectId** | [**string**] |  | defaults to undefined|
| **geometryId** | [**string**] |  | defaults to undefined|


### Return type

**Point**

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

# **pointControllerFindAllV1**
> Array<Point> pointControllerFindAllV1()


### Example

```typescript
import {
    PointApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new PointApi(configuration);

let projectId: string; // (default to undefined)
let geometryId: string; // (default to undefined)

const { status, data } = await apiInstance.pointControllerFindAllV1(
    projectId,
    geometryId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **projectId** | [**string**] |  | defaults to undefined|
| **geometryId** | [**string**] |  | defaults to undefined|


### Return type

**Array<Point>**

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

# **pointControllerFindOneV1**
> Point pointControllerFindOneV1()


### Example

```typescript
import {
    PointApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new PointApi(configuration);

let projectId: string; // (default to undefined)
let geometryId: string; // (default to undefined)
let id: string; // (default to undefined)

const { status, data } = await apiInstance.pointControllerFindOneV1(
    projectId,
    geometryId,
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **projectId** | [**string**] |  | defaults to undefined|
| **geometryId** | [**string**] |  | defaults to undefined|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**Point**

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

# **pointControllerRemoveV1**
> pointControllerRemoveV1()


### Example

```typescript
import {
    PointApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new PointApi(configuration);

let projectId: string; // (default to undefined)
let geometryId: string; // (default to undefined)
let id: string; // (default to undefined)

const { status, data } = await apiInstance.pointControllerRemoveV1(
    projectId,
    geometryId,
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **projectId** | [**string**] |  | defaults to undefined|
| **geometryId** | [**string**] |  | defaults to undefined|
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
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **pointControllerUpdateV1**
> pointControllerUpdateV1(updatePointDto)


### Example

```typescript
import {
    PointApi,
    Configuration,
    UpdatePointDto
} from './api';

const configuration = new Configuration();
const apiInstance = new PointApi(configuration);

let projectId: string; // (default to undefined)
let geometryId: string; // (default to undefined)
let id: string; // (default to undefined)
let updatePointDto: UpdatePointDto; //

const { status, data } = await apiInstance.pointControllerUpdateV1(
    projectId,
    geometryId,
    id,
    updatePointDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updatePointDto** | **UpdatePointDto**|  | |
| **projectId** | [**string**] |  | defaults to undefined|
| **geometryId** | [**string**] |  | defaults to undefined|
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
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

