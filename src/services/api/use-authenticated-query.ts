import {
  useMutation,
  useQuery,
  type UseQueryOptions,
  type UseQueryResult,
} from "@tanstack/react-query";
import { apiClient } from "./axios-client";
import { useAuth } from "../auth/auth-context";
import { useLoading } from "../../common/useLoadingHooks";

export function useAuthenticatedQuery<TData = unknown, TError = Error>(
  endpoint: string,
  options?: Omit<UseQueryOptions<TData, TError>, "queryFn">,
): UseQueryResult<TData, TError> {
  const { token, isAuthReady } = useAuth();
  const { setIsLoading } = useLoading();

  return useQuery<TData, TError>({
    queryKey: [token, ...(options?.queryKey ?? [])],
    enabled: Boolean(token) && isAuthReady,
    queryFn: async () => {
      setIsLoading(true);
      try {
        const response = await apiClient.get(endpoint, {});
        setIsLoading(false);
        return response.data;
      } catch (error) {
        setIsLoading(false);
        return null;
      }
    },
    retry: options?.retry ?? false,
    ...options,
  });
}

/**
export function useAuthenticatedMutation<
  TData = unknown,
  TError = Error,
  TVariables = unknown,
>(mutationFn: TVariables, onSuccess: any, onError: any) {
  return useMutation({
    mutationFn: async (data) => {
      mutationFn(data);
    },
    onSuccess: onSuccess,
    onError: onError,
  });
}
*/
