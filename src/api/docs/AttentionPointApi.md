# AttentionPointApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**attentionPointControllerCreateV2**](#attentionpointcontrollercreatev2) | **POST** /v2/projects/{projectId}/attention-points | Crée un nouveau point d\&#39;attention pour un projet spécifique.|
|[**attentionPointControllerFindAllV2**](#attentionpointcontrollerfindallv2) | **GET** /v2/projects/{projectId}/attention-points | Récupère tous les points d\&#39;attention d\&#39;un projet spécifique.|
|[**attentionPointControllerFindOneV2**](#attentionpointcontrollerfindonev2) | **GET** /v2/projects/{projectId}/attention-points/{id} | Récupère un point d\&#39;attention spécifique d\&#39;un projet.|
|[**attentionPointControllerRemoveV2**](#attentionpointcontrollerremovev2) | **DELETE** /v2/projects/{projectId}/attention-points/{id} | Supprime un point d\&#39;attention spécifique d\&#39;un projet.|

# **attentionPointControllerCreateV2**
> AttentionPoint attentionPointControllerCreateV2(createAttentionPointDto)


### Example

```typescript
import {
    AttentionPointApi,
    Configuration,
    CreateAttentionPointDto
} from './api';

const configuration = new Configuration();
const apiInstance = new AttentionPointApi(configuration);

let projectId: string; // (default to undefined)
let createAttentionPointDto: CreateAttentionPointDto; //

const { status, data } = await apiInstance.attentionPointControllerCreateV2(
    projectId,
    createAttentionPointDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createAttentionPointDto** | **CreateAttentionPointDto**|  | |
| **projectId** | [**string**] |  | defaults to undefined|


### Return type

**AttentionPoint**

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

# **attentionPointControllerFindAllV2**
> Array<GetAttentionPointsResponse> attentionPointControllerFindAllV2()


### Example

```typescript
import {
    AttentionPointApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AttentionPointApi(configuration);

let projectId: string; // (default to undefined)

const { status, data } = await apiInstance.attentionPointControllerFindAllV2(
    projectId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **projectId** | [**string**] |  | defaults to undefined|


### Return type

**Array<GetAttentionPointsResponse>**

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

# **attentionPointControllerFindOneV2**
> GetAttentionPointsResponse attentionPointControllerFindOneV2()


### Example

```typescript
import {
    AttentionPointApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AttentionPointApi(configuration);

let projectId: string; // (default to undefined)
let id: string; // (default to undefined)

const { status, data } = await apiInstance.attentionPointControllerFindOneV2(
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

**GetAttentionPointsResponse**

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

# **attentionPointControllerRemoveV2**
> attentionPointControllerRemoveV2()


### Example

```typescript
import {
    AttentionPointApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new AttentionPointApi(configuration);

let projectId: string; // (default to undefined)
let id: string; // (default to undefined)

const { status, data } = await apiInstance.attentionPointControllerRemoveV2(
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

