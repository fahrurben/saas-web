import { Button, useToast } from "@astryxdesign/core";
import { DialogHeader } from "@astryxdesign/core/Dialog";
import * as yup from "yup";

import {
  HStack,
  Layout,
  LayoutContent,
  LayoutFooter,
  VStack,
} from "@astryxdesign/core/Layout";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { onFormError } from "../../common/helpers";
import FormCheckBox from "../../components/form/form-check-box";
import { useUpdatePermissionMutation } from "../../services/api/users";
import type { User } from "../../services/types/user";
import { yupResolver } from "@hookform/resolvers/yup";

type PermissionFormData = {
  admin?: boolean;
};

let validationSchema = yup.object({
  admin: yup.boolean(),
});

function PermissionModal({
  user,
  onClose,
  refresh,
}: {
  user: User | null | undefined;
  onClose: () => void;
  refresh: () => void;
}) {
  const { t } = useTranslation();
  const toast = useToast();

  const { control, handleSubmit, reset } = useForm<PermissionFormData>({
    resolver: yupResolver(validationSchema),
    defaultValues: { admin: false },
  });

  const onUpdateSuccess = () => {
    toast({
      body: "Update permisssion success",
      isAutoHide: true,
      autoHideDuration: 3000,
    });
    onClose();
    refresh();
  };

  const updateMutation = useUpdatePermissionMutation(
    onUpdateSuccess,
    onFormError,
  );

  useEffect(() => {
    if (user?.groups) {
      let initialData: Record<string, unknown> = {};
      for (const group of user?.groups) {
        initialData[group?.name] = true;
      }
      reset(initialData);
    }
  }, [user]);

  const onSubmit = (formData: PermissionFormData) => {
    if (user?.id) {
      updateMutation.mutate({ id: user?.id, formData });
    }
  };

  return (
    <Layout
      header={
        <DialogHeader
          title="Permissions"
          subtitle="Change user permissions"
          onOpenChange={() => onClose()}
        />
      }
      content={
        <LayoutContent>
          <VStack gap={4}>
            <form onSubmit={handleSubmit(onSubmit)}>
              <FormCheckBox<PermissionFormData>
                control={control}
                name="admin"
                label={t("admin")}
              ></FormCheckBox>
            </form>
          </VStack>
        </LayoutContent>
      }
      footer={
        <LayoutFooter>
          <HStack gap={2} hAlign="end">
            <Button label="Cancel" variant="secondary" onClick={onClose} />
            <Button
              label="Save"
              variant="primary"
              onClick={handleSubmit(onSubmit)}
              isLoading={updateMutation.isPending}
            />
          </HStack>
        </LayoutFooter>
      }
    />
  );
}

export default PermissionModal;
