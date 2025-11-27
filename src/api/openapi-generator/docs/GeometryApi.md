# GeometryApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**geometryControllerCreateV1**](#geometrycontrollercreatev1) | **POST** /v1/projects/{projectId}/geometries | |
|[**geometryControllerFindAllV1**](#geometrycontrollerfindallv1) | **GET** /v1/projects/{projectId}/geometries | |
|[**geometryControllerFindOneV1**](#geometrycontrollerfindonev1) | **GET** /v1/projects/{projectId}/geometries/{id} | |
|[**geometryControllerRemoveV1**](#geometrycontrollerremovev1) | **DELETE** /v1/projects/{projectId}/geometries/{id} | |
|[**geometryControllerUpdateV1**](#geometrycontrollerupdatev1) | **PUT** /v1/projects/{projectId}/geometries/{id} | |

# **geometryControllerCreateV1**
> Geometry geometryControllerCreateV1(createGeometryDto)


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

const { status, data } = await apiInstance.geometryControllerCreateV1(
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

# **geometryControllerFindAllV1**
> Array<Geometry> geometryControllerFindAllV1()


### Example

```typescript
import {
    GeometryApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new GeometryApi(configuration);

let projectId: string; // (default to undefined)

const { status, data } = await apiInstance.geometryControllerFindAllV1(
    projectId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **projectId** | [**string**] |  | defaults to undefined|


### Return type

**Array<Geometry>**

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

# **geometryControllerFindOneV1**
> Geometry geometryControllerFindOneV1()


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

const { status, data } = await apiInstance.geometryControllerFindOneV1(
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

**Geometry**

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

# **geometryControllerRemoveV1**
> geometryControllerRemoveV1()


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

const { status, data } = await apiInstance.geometryControllerRemoveV1(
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

# **geometryControllerUpdateV1**
> geometryControllerUpdateV1(updateGeometryDto)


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

const { status, data } = await apiInstance.geometryControllerUpdateV1(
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

