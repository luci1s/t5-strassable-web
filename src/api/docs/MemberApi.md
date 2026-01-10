# MemberApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**memberControllerCreateV2**](#membercontrollercreatev2) | **POST** /v2/projects/{projectId}/teams/{teamId}/members | Ajoute un nouveau membre à une équipe spécifique.|
|[**memberControllerDeleteV2**](#membercontrollerdeletev2) | **DELETE** /v2/projects/{projectId}/teams/{teamId}/members/{id} | Supprime un membre spécifique d\&#39;une équipe.|

# **memberControllerCreateV2**
> GetMemberResponse memberControllerCreateV2(createMemberDto)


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
let teamId: string; // (default to undefined)
let createMemberDto: CreateMemberDto; //

const { status, data } = await apiInstance.memberControllerCreateV2(
    projectId,
    teamId,
    createMemberDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createMemberDto** | **CreateMemberDto**|  | |
| **projectId** | [**string**] |  | defaults to undefined|
| **teamId** | [**string**] |  | defaults to undefined|


### Return type

**GetMemberResponse**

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

# **memberControllerDeleteV2**
> memberControllerDeleteV2()


### Example

```typescript
import {
    MemberApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new MemberApi(configuration);

let projectId: string; // (default to undefined)
let teamId: string; // (default to undefined)
let id: string; // (default to undefined)

const { status, data } = await apiInstance.memberControllerDeleteV2(
    projectId,
    teamId,
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **projectId** | [**string**] |  | defaults to undefined|
| **teamId** | [**string**] |  | defaults to undefined|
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

