import { useMutation } from "@tanstack/react-query";
import { API_URL } from "../constant";
import type { OnErrorCallback, OnSuccessCallback } from "../types/common";
import type { CompanySubscription } from "../types/subscription";
import { apiClient } from "./axios-client";
import { useAuthenticatedQuery } from "./use-authenticated-query";

export function useGetSubscription() {
  const endpoint = `${API_URL}/accounts/get-subscription`;

  return useAuthenticatedQuery<CompanySubscription>(`${endpoint}`, {
    queryKey: ["subscription"],
  });
}

export function useCreateSubscription(
  onSuccess: OnSuccessCallback,
  onError: OnErrorCallback,
) {
  const endpoint = `${API_URL}/accounts/create-subscription`;

  const mutationFn = async () => {
    const response = await apiClient.post(endpoint, null);
    return response.data;
  };

  return useMutation({
    mutationFn: mutationFn,
    onSuccess: onSuccess,
    onError: onError,
  });
}
