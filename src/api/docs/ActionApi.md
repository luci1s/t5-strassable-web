# ActionApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**actionControllerUpdateV2**](#actioncontrollerupdatev2) | **PUT** /v2/projects/{projectId}/safety-equipment/{safetyEquipmentId}/actions/{id} | Met à jour une action spécifique d\&#39;un équipement de sécurité.|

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

