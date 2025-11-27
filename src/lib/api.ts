// src/lib/api.ts
import { Configuration } from "@/api/openapi-generator/configuration";
import {
  ProjectApi,
  GeometryApi,
  InterestPointApi,
  PointApi,
  MemberApi,
} from "@/api/openapi-generator";
import axios from "axios";

/**
 * 1. Global Axios instance
 */
export const axiosInstance = axios.create({
  baseURL: "http://localhost:8000",
  timeout: 5000,
});

/**
 * 2. OpenAPI Configuration using axios
 */
const configuration = new Configuration({
  basePath: "http://localhost:8000",
});

/**
 * 3. Instantiate all API clients with axios
 */
export const projectApi = new ProjectApi(configuration, undefined, axiosInstance);
export const geometryApi = new GeometryApi(configuration, undefined, axiosInstance);
export const interestPointApi = new InterestPointApi(configuration, undefined, axiosInstance);
export const pointApi = new PointApi(configuration, undefined, axiosInstance);
export const memberApi = new MemberApi(configuration, undefined, axiosInstance);

/**
 * 4. Export a container if you want simple grouping
 */
export const api = {
  project: projectApi,
  geometry: geometryApi,
  interestPoint: interestPointApi,
  point: pointApi,
  member: memberApi,
};
