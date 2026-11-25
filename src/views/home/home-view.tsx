import { Heading, VStack, Text } from "@astryxdesign/core";
import {
  AuthContext,
  useAuth,
  useAuthProtected,
} from "../../services/auth/auth-context";
import { useContext, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { API_URL } from "../../services/constant";
import axios from "axios";
import { apiClient } from "../../services/api/axios-client";

const HomeView = () => {
  useAuthProtected();
  const queryClient = useQueryClient();
  const { token, isAuthReady } = useAuth();

  const { data } = useQuery({
    queryKey: ["users", token],
    enabled: Boolean(token) && isAuthReady,
    queryFn: async () => {
      return await apiClient.get(API_URL + "/accounts/users", {});
    },
  });

  console.log(data);

  return (
    <VStack gap={4} padding={6}>
      <Heading level={3}>Page Content</Heading>
      <Text type="body">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris.
      </Text>
    </VStack>
  );
};

export default HomeView;
