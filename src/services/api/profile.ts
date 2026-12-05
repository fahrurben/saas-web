import { useMutation } from "@tanstack/react-query";
import { API_URL } from "../constant";
import type { OnErrorCallback, OnSuccessCallback } from "../types/common";
import { apiClient } from "./axios-client";
import { useAuthenticatedQuery } from "./use-authenticated-query";
import type { InfinityPaginationType } from "../types/infinity-pagination-type";
import type { Profile, User } from "../types/user";

export function useUpdateProfileService(
  onSuccess: OnSuccessCallback,
  onError: OnErrorCallback,
) {
  const endpoint = `${API_URL}/accounts/profiles/update_profile`;

  const mutationFn = async (data: Record<string, unknown>) => {
    const response = await apiClient.patch(endpoint, data);
    return response.data;
  };

  return useMutation({
    mutationFn: mutationFn,
    onSuccess: onSuccess,
    onError: onError,
  });
}

export function useGetMyProfileService() {
  const endpoint = `${API_URL}/accounts/profiles/my_profile`;

  return useAuthenticatedQuery<Profile>(`${endpoint}`);
}
