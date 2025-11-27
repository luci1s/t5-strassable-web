# MemberApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**memberControllerCreateV1**](#membercontrollercreatev1) | **POST** /v1/projects/{projectId}/members | |
|[**memberControllerDeleteV1**](#membercontrollerdeletev1) | **DELETE** /v1/projects/{projectId}/members/{id} | |

# **memberControllerCreateV1**
> PickTypeClass memberControllerCreateV1(createMemberDto)


### Example

```typescript
import {
    MemberApi,
    Configuration,
    CreateMemberDto
} from './api';

const configuration = new Configuration();
const apiInstance = new MemberApi(configuration);

let projectId: string; // (default to undefined)
let createMemberDto: CreateMemberDto; //

const { status, data } = await apiInstance.memberControllerCreateV1(
    projectId,
    createMemberDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createMemberDto** | **CreateMemberDto**|  | |
| **projectId** | [**string**] |  | defaults to undefined|


### Return type

**PickTypeClass**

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

# **memberControllerDeleteV1**
> memberControllerDeleteV1()


### Example

```typescript
import {
    MemberApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new MemberApi(configuration);

let projectId: string; // (default to undefined)
let id: string; // (default to undefined)

const { status, data } = await apiInstance.memberControllerDeleteV1(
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

