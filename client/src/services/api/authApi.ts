import axios from 'axios'
import { AUTH_API_ROUTES } from "../../constants/apiRoutes/authRoutes";
import api, { axiosWrapper } from "../axiosWrapper";

import type {
  ICurrentUserResponse,
  ILoginRequest,
  ILoginResponse,
  ILogoutResponse,
  ISignupRequest,
  ISignupResponse,
} from "../../types/api/auth";

export function getAuthRequestErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError<{ message?: unknown }>(error)) {
    const message = error.response?.data?.message
    if (typeof message === 'string' && message.trim()) return message
    if (!error.response) return 'Unable to connect to the server. Check your connection and try again.'
    return fallback
  }

  return fallback
}

async function signup(request: ISignupRequest): Promise<ISignupResponse> {
  const response = await axiosWrapper<ISignupResponse>(
    api.post<ISignupResponse>(AUTH_API_ROUTES.signup, request),
  );

  return response.data;
}

async function login(request: ILoginRequest): Promise<ILoginResponse> {
  const response = await axiosWrapper<ILoginResponse>(
    api.post<ILoginResponse>(AUTH_API_ROUTES.login, request),
  );

  return response.data;
}

async function getCurrentUser(): Promise<ICurrentUserResponse> {
  const response = await axiosWrapper<ICurrentUserResponse>(
    api.get<ICurrentUserResponse>(AUTH_API_ROUTES.currentUser),
  );

  return response.data;
}

async function logout(): Promise<ILogoutResponse> {
  const response = await axiosWrapper<ILogoutResponse>(
    api.post<ILogoutResponse>(AUTH_API_ROUTES.logout),
  );

  return response.data;
}

export const authApi = { signup, login, getCurrentUser, logout };
