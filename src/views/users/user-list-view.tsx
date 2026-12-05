import {
  Button,
  Dialog,
  Heading,
  HStack,
  MoreMenu,
  Text,
  useImperativeDialog,
  usePowerSearchConfig,
  VStack,
} from "@astryxdesign/core";
import {
  paginateData,
  proportional,
  Table,
  useTableFiltering,
  useTableFilterState,
  useTablePagination,
  type TableColumn,
  type TableFilterState,
} from "@astryxdesign/core/Table";
import { useQueryClient } from "@tanstack/react-query";
import { useContext, useEffect, useState } from "react";
import { boolLabel, debounceValue } from "../../common/helpers";
import { useGetUsersService } from "../../services/api/users";
import { useAuthProtected } from "../../services/auth/auth-context";
import { PAGE_SIZE } from "../../services/constant";
import type { User } from "../../services/types/user";
import InviteModal from "./invite-modal";
import PermissionModal from "./permission-modal";
import { LoadingContext } from "../../common/useLoadingHooks";

const fields = [
  { key: "id", type: "number", label: "ID" },
  { key: "email", type: "string", label: "Email" },
  { key: "full_name", type: "string", label: "Full Name" },
  {
    key: "is_active",
    type: "enum",
    enumValues: [
      { value: "true", label: "Yes" },
      { value: "false", label: "No" },
    ],
    label: "Is Active",
  },
  {
    key: "is_verified",
    type: "enum",
    enumValues: [
      { value: "true", label: "Yes" },
      { value: "false", label: "No" },
    ],
    label: "Is is_verified",
  },
] as const;

const UserListView = () => {
  useAuthProtected();
  const [page, setPage] = useState(1);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [isPermissionModalOpen, setIsPermissionModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>();
  const { config } = usePowerSearchConfig(fields, "users");
  const { filters, onFilterChange } = useTableFilterState();

  const debouncedFilters = debounceValue<TableFilterState>(filters);

  const { data: { results: users = [] } = {}, refetch } = useGetUsersService(
    page,
    debouncedFilters,
  );

  const columns: TableColumn<User>[] = [
    { key: "email", header: "Email", width: proportional(1), filter: "email" },
    {
      key: "full_name",
      header: "Full Name",
      width: proportional(1),
      filter: "full_name",
    },
    {
      key: "is_active",
      header: "Is Active",
      width: proportional(1),
      filter: "is_active",
      renderCell: (row) => (
        <Text className="text-center">{boolLabel(row.is_active)}</Text>
      ),
    },
    {
      key: "is_verified",
      header: "Is Verified",
      width: proportional(1),
      filter: "is_active",
      renderCell: (row) => (
        <Text className="text-center">{boolLabel(row.is_verified)}</Text>
      ),
    },
    {
      key: "action",
      header: "Action",
      width: proportional(1),
      renderCell: (row) => (
        <MoreMenu
          variant="secondary"
          label="Document actions"
          items={[
            {
              label: "Change Permissions",
              onClick: () => {
                const rowId = row?.id ?? 0;
                openPermissionModal(rowId);
              },
            },
          ]}
        />
      ),
    },
  ];

  const plugin = useTablePagination<User>({
    page,
    onPageChange: setPage,
    totalItems: users?.length,
    pageSize: PAGE_SIZE,
  });

  const filterPlugin = useTableFiltering<User>({
    filters: filters,
    onFilterChange,
    searchConfig: config,
    variant: "inline",
  });

  const refresh = () => {
    refetch();
  };

  const openPermissionModal = (id: number) => {
    const user = users.find((user) => user.id === id);
    setSelectedUser(user);
    setIsPermissionModalOpen(true);
  };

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
          isStriped
          hasHover
          plugins={{ pagination: plugin, filter: filterPlugin }}
        />
      </VStack>
      <Dialog
        isOpen={isInviteModalOpen}
        onOpenChange={() => {
          setIsInviteModalOpen(false);
        }}
        purpose="form"
        width={480}
      >
        <InviteModal
          onClose={() => setIsInviteModalOpen(false)}
          refresh={refresh}
        />
      </Dialog>

      <Dialog
        isOpen={isPermissionModalOpen}
        onOpenChange={() => {
          setIsInviteModalOpen(false);
        }}
        purpose="form"
        width={480}
      >
        <PermissionModal
          user={selectedUser}
          onClose={() => setIsPermissionModalOpen(false)}
          refresh={refresh}
        />
      </Dialog>
    </div>
  );
};

export default UserListView;
