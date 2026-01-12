# MapApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**mapControllerFindTileV2**](#mapcontrollerfindtilev2) | **GET** /v2/maps/tiles/{z}/{x}/{y} | Récupère une tuile de carte au format PNG pour les coordonnées spécifiées. Les tuiles sont mises en cache pendant 24 heures côté client. Accessible sans authentification.|
|[**mapControllerSearchV2**](#mapcontrollersearchv2) | **GET** /v2/maps/search | Recherche des adresses selon les critères fournis. Accessible sans authentification.|

# **mapControllerFindTileV2**
> mapControllerFindTileV2()


### Example

```typescript
import {
    MapApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new MapApi(configuration);

let z: number; // (default to undefined)
let x: number; // (default to undefined)
let y: number; // (default to undefined)

const { status, data } = await apiInstance.mapControllerFindTileV2(
    z,
    x,
    y
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **z** | [**number**] |  | defaults to undefined|
| **x** | [**number**] |  | defaults to undefined|
| **y** | [**number**] |  | defaults to undefined|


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

# **mapControllerSearchV2**
> Array<object> mapControllerSearchV2()


### Example

```typescript
import {
    MapApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new MapApi(configuration);

let q: string; //Terme de recherche pour l\'adresse. Peut contenir une adresse partielle ou complète à rechercher. @optional (optional) (default to undefined)
let format: string; //Format de la réponse souhaitée. Permet de spécifier le format des résultats retournés (ex: json, xml). @optional (optional) (default to undefined)

const { status, data } = await apiInstance.mapControllerSearchV2(
    q,
    format
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **q** | [**string**] | Terme de recherche pour l\&#39;adresse. Peut contenir une adresse partielle ou complète à rechercher. @optional | (optional) defaults to undefined|
| **format** | [**string**] | Format de la réponse souhaitée. Permet de spécifier le format des résultats retournés (ex: json, xml). @optional | (optional) defaults to undefined|


### Return type

**Array<object>**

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

