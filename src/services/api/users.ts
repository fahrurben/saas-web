import type { number } from "yup";
import { API_URL } from "../constant";
import { useAuthenticatedQuery } from "./use-authenticated-query";
import type { User } from "../types/user";
import type { InfinityPaginationType } from "../types/infinity-pagination-type";

export function useGetUsersService(page: number) {
  const endpoint = `${API_URL}/accounts/users?page=${page}`;

  return useAuthenticatedQuery<InfinityPaginationType<User>>(`${endpoint}`, {
    queryKey: ["users", page],
  });
}
