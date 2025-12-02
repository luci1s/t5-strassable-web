# InterestPointApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**interestPointControllerCreateV1**](#interestpointcontrollercreatev1) | **POST** /v1/projects/{projectId}/interest-points | |
|[**interestPointControllerFindAllV1**](#interestpointcontrollerfindallv1) | **GET** /v1/projects/{projectId}/interest-points | |
|[**interestPointControllerFindOneV1**](#interestpointcontrollerfindonev1) | **GET** /v1/projects/{projectId}/interest-points/{id} | |
|[**interestPointControllerRemoveV1**](#interestpointcontrollerremovev1) | **DELETE** /v1/projects/{projectId}/interest-points/{id} | |
|[**interestPointControllerUpdateV1**](#interestpointcontrollerupdatev1) | **PUT** /v1/projects/{projectId}/interest-points/{id} | |

# **interestPointControllerCreateV1**
> InterestPoint interestPointControllerCreateV1(createInterestPointDto)


### Example

```typescript
import {
    InterestPointApi,
    Configuration,
    CreateInterestPointDto
} from './api';

const configuration = new Configuration();
const apiInstance = new InterestPointApi(configuration);

let projectId: string; // (default to undefined)
let createInterestPointDto: CreateInterestPointDto; //

const { status, data } = await apiInstance.interestPointControllerCreateV1(
    projectId,
    createInterestPointDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createInterestPointDto** | **CreateInterestPointDto**|  | |
| **projectId** | [**string**] |  | defaults to undefined|


### Return type

**InterestPoint**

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

# **interestPointControllerFindAllV1**
> Array<InterestPoint> interestPointControllerFindAllV1()


### Example

```typescript
import {
    InterestPointApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new InterestPointApi(configuration);

let projectId: string; // (default to undefined)
let type: string; // (optional) (default to undefined)
let minLat: number; // (optional) (default to undefined)
let maxLat: number; // (optional) (default to undefined)
let minLng: number; // (optional) (default to undefined)
let maxLng: number; // (optional) (default to undefined)

const { status, data } = await apiInstance.interestPointControllerFindAllV1(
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

**Array<InterestPoint>**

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

# **interestPointControllerFindOneV1**
> InterestPoint interestPointControllerFindOneV1()


### Example

```typescript
import {
    InterestPointApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new InterestPointApi(configuration);

let projectId: string; // (default to undefined)
let id: string; // (default to undefined)

const { status, data } = await apiInstance.interestPointControllerFindOneV1(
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

**InterestPoint**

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

# **interestPointControllerRemoveV1**
> interestPointControllerRemoveV1()


### Example

```typescript
import {
    InterestPointApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new InterestPointApi(configuration);

let projectId: string; // (default to undefined)
let id: string; // (default to undefined)

const { status, data } = await apiInstance.interestPointControllerRemoveV1(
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

# **interestPointControllerUpdateV1**
> interestPointControllerUpdateV1(updateInterestPointDto)


### Example

```typescript
import {
    InterestPointApi,
    Configuration,
    UpdateInterestPointDto
} from './api';

const configuration = new Configuration();
const apiInstance = new InterestPointApi(configuration);

let projectId: string; // (default to undefined)
let id: string; // (default to undefined)
let updateInterestPointDto: UpdateInterestPointDto; //

const { status, data } = await apiInstance.interestPointControllerUpdateV1(
    projectId,
    id,
    updateInterestPointDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateInterestPointDto** | **UpdateInterestPointDto**|  | |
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

