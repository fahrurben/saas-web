import { useMutation } from "@tanstack/react-query";
import { API_URL } from "../constant";
import type { OnErrorCallback, OnSuccessCallback } from "../types/common";
import type { InfinityPaginationType } from "../types/infinity-pagination-type";
import type { User } from "../types/user";
import { apiClient } from "./axios-client";
import { useAuthenticatedQuery } from "./use-authenticated-query";

export function useGetUsersService(page: number, filters: unknown) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      if (Array.isArray(value)) {
        value.forEach((v) => params.append(key, String(v)));
      } else {
        params.set(key, String(value));
      }
    }
  });
  params.set("page", page);

  const endpoint = `${API_URL}/accounts/users?${params.toString()}`;

  return useAuthenticatedQuery<InfinityPaginationType<User>>(`${endpoint}`, {
    queryKey: ["users", page, filters],
  });
}

export function useInviteUserService(
  onSuccess: OnSuccessCallback,
  onError: OnErrorCallback,
) {
  const endpoint = `${API_URL}/accounts/users/invite`;

  const mutationFn = async (data: Record<string, unknown>) => {
    const response = await apiClient.post(endpoint, data);
    return response.data;
  };

  return useMutation({
    mutationFn: mutationFn,
    onSuccess: onSuccess,
    onError: onError,
  });
}

export function useRegisterService(
  onSuccess: OnSuccessCallback,
  onError: OnErrorCallback,
) {
  const endpoint = `${API_URL}/accounts/register`;

  const mutationFn = async (data: Record<string, unknown>) => {
    const response = await apiClient.post(endpoint, data);
    return response.data;
  };

  return useMutation({
    mutationFn: mutationFn,
    onSuccess: onSuccess,
    onError: onError,
  });
}

export function useUpdatePermissionMutation(
  onSuccess: OnSuccessCallback,
  onError: OnErrorCallback,
) {
  const mutationFn = async ({
    id,
    formData,
  }: {
    id: number;
    formData: Record<string, unknown>;
  }) => {
    console.log(formData);
    const endpoint = `${API_URL}/accounts/users/${id}/assign_permissions`;

    const data = {
      permissions: { ...formData },
    };
    const response = await apiClient.post(endpoint, data);
    return response.data;
  };

  return useMutation({
    mutationFn: mutationFn,
    onSuccess: onSuccess,
    onError: onError,
  });
}
