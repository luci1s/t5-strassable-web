# TransferApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**transferControllerCreateV2**](#transfercontrollercreatev2) | **POST** /v2/projects/{projectId}/transfers | Configure un nouveau transfert pour un projet spécifique.|
|[**transferControllerExportPlanningDataV2**](#transfercontrollerexportplanningdatav2) | **POST** /v2/projects/{projectId}/transfers/{id}/export-planning | Exporte les données de planification d\&#39;un transfert spécifique. Accessible sans authentification.|
|[**transferControllerImportDataV2**](#transfercontrollerimportdatav2) | **POST** /v2/projects/{projectId}/transfers/{id}/import | Importe des données dans un transfert, incluant des points à sécuriser et leurs photos associées. Cet endpoint accepte des fichiers multipart (photos) et valide leur format (PNG, JPEG, JPG). Les photos sont associées aux points à sécuriser via un préfixe dans leur nom de fichier. Accessible sans authentification.|
|[**transferControllerJoinTransferV2**](#transfercontrollerjointransferv2) | **GET** /v2/projects/{projectId}/transfers/{id} | Permet de rejoindre un transfert existant. Cet endpoint est accessible sans authentification.|

# **transferControllerCreateV2**
> CreateTransferResponse transferControllerCreateV2(createTransferDto)


### Example

```typescript
import {
    TransferApi,
    Configuration,
    CreateTransferDto
} from './api';

const configuration = new Configuration();
const apiInstance = new TransferApi(configuration);

let projectId: string; // (default to undefined)
let createTransferDto: CreateTransferDto; //

const { status, data } = await apiInstance.transferControllerCreateV2(
    projectId,
    createTransferDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createTransferDto** | **CreateTransferDto**|  | |
| **projectId** | [**string**] |  | defaults to undefined|


### Return type

**CreateTransferResponse**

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

# **transferControllerExportPlanningDataV2**
> GetTransferPlanningResponse transferControllerExportPlanningDataV2(exportPlanningDataDto)


### Example

```typescript
import {
    TransferApi,
    Configuration,
    ExportPlanningDataDto
} from './api';

const configuration = new Configuration();
const apiInstance = new TransferApi(configuration);

let projectId: string; // (default to undefined)
let id: string; // (default to undefined)
let exportPlanningDataDto: ExportPlanningDataDto; //

const { status, data } = await apiInstance.transferControllerExportPlanningDataV2(
    projectId,
    id,
    exportPlanningDataDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **exportPlanningDataDto** | **ExportPlanningDataDto**|  | |
| **projectId** | [**string**] |  | defaults to undefined|
| **id** | [**string**] |  | defaults to undefined|


### Return type

**GetTransferPlanningResponse**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **transferControllerImportDataV2**
> transferControllerImportDataV2(importRawDataDto)


### Example

```typescript
import {
    TransferApi,
    Configuration,
    ImportRawDataDto
} from './api';

const configuration = new Configuration();
const apiInstance = new TransferApi(configuration);

let projectId: string; // (default to undefined)
let id: string; // (default to undefined)
let importRawDataDto: ImportRawDataDto; //

const { status, data } = await apiInstance.transferControllerImportDataV2(
    projectId,
    id,
    importRawDataDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **importRawDataDto** | **ImportRawDataDto**|  | |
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

# **transferControllerJoinTransferV2**
> GetTransferResponse transferControllerJoinTransferV2()


### Example

```typescript
import {
    TransferApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new TransferApi(configuration);

let projectId: string; // (default to undefined)
let id: string; // (default to undefined)

const { status, data } = await apiInstance.transferControllerJoinTransferV2(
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

**GetTransferResponse**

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

