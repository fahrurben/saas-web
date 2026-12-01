import { useMutation } from "@tanstack/react-query";
import { API_URL } from "../constant";
import type { OnErrorCallback, OnSuccessCallback } from "../types/common";
import type { InfinityPaginationType } from "../types/infinity-pagination-type";
import type { User } from "../types/user";
import { apiClient } from "./axios-client";
import { useAuthenticatedQuery } from "./use-authenticated-query";

export function useGetUsersService(page: number) {
  const endpoint = `${API_URL}/accounts/users?page=${page}`;

  return useAuthenticatedQuery<InfinityPaginationType<User>>(`${endpoint}`, {
    queryKey: ["users", page],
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
