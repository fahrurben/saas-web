import {
  Button,
  Dialog,
  Heading,
  HStack,
  Text,
  useImperativeDialog,
  VStack,
} from "@astryxdesign/core";
import {
  paginateData,
  proportional,
  Table,
  useTablePagination,
  type TableColumn,
} from "@astryxdesign/core/Table";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { boolLabel } from "../../common/helpers";
import { useGetUsersService } from "../../services/api/users";
import { useAuthProtected } from "../../services/auth/auth-context";
import { PAGE_SIZE } from "../../services/constant";
import type { User } from "../../services/types/user";
import InviteModal from "./invite-modal";

const UserListView = () => {
  useAuthProtected();
  const [page, setPage] = useState(1);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);

  const { data: { results: users } = {}, refetch } = useGetUsersService(page);

  const plugin = useTablePagination<User>({
    page,
    onPageChange: setPage,
    totalItems: users?.length,
    pageSize: PAGE_SIZE,
  });

  const columns: TableColumn<User>[] = [
    { key: "email", header: "Email", width: proportional(1) },
    { key: "full_name", header: "Full Name", width: proportional(1) },
    {
      key: "is_active",
      header: "Is Active",
      width: proportional(1),
      renderCell: (row) => (
        <Text className="text-center">{boolLabel(row.is_active)}</Text>
      ),
    },
    {
      key: "is_verified",
      header: "Is Verified",
      width: proportional(1),
      renderCell: (row) => (
        <Text className="text-center">{boolLabel(row.is_verified)}</Text>
      ),
    },
  ];

  const refresh = () => {
    refetch();
  };

  useEffect(() => {}, []);

  return (
    <div>
      <VStack gap={4} padding={6}>
        <HStack gap={2}>
          <Heading level={2}>User</Heading>
          <Button label="Invite" onClick={() => setIsInviteModalOpen(true)} />
        </HStack>

        <Table
          data={paginateData(users ?? [], page, PAGE_SIZE)}
          columns={columns}
          idKey="id"
          plugins={{ pagination: plugin }}
        />
      </VStack>
      <Dialog
        isOpen={isInviteModalOpen}
        onOpenChange={() => {}}
        purpose="form"
        width={480}
      >
        <InviteModal
          onClose={() => setIsInviteModalOpen(false)}
          refresh={refresh}
        />
      </Dialog>
    </div>
  );
};

export default UserListView;
