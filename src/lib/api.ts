// src/lib/api.ts
import { Configuration } from "@/api/configuration.ts";
import {
  ProjectApi,
  GeometryApi,
  InterestPointApi,
  PointApi,
  MemberApi, UserApi, TeamApi,
} from "@/api";
import axios from "axios";

/**
 * 1. Global Axios instance
 */
export const axiosInstance = axios.create({
  baseURL: "http://localhost:8000",
  timeout: 5000,
  withCredentials: true,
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
const projectApi = new ProjectApi(configuration, undefined, axiosInstance);
const geometryApi = new GeometryApi(configuration, undefined, axiosInstance);
const interestPointApi = new InterestPointApi(configuration, undefined, axiosInstance);
const pointApi = new PointApi(configuration, undefined, axiosInstance);
const memberApi = new MemberApi(configuration, undefined, axiosInstance);
const userApi = new UserApi(configuration, undefined, axiosInstance);
const teamApi = new TeamApi(configuration, undefined, axiosInstance);

/**
 * 4. Export a container if you want simple grouping
 */
export const api = {
  project: projectApi,
  geometry: geometryApi,
  interestPoint: interestPointApi,
  point: pointApi,
  member: memberApi,
  user: userApi,
  team: teamApi,
};
