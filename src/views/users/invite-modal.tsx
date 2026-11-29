import { Button, useToast } from "@astryxdesign/core";
import { DialogHeader } from "@astryxdesign/core/Dialog";
import * as yup from "yup";

import {
  Layout,
  LayoutContent,
  LayoutFooter,
  HStack,
  VStack,
} from "@astryxdesign/core/Layout";
import FormTextInput from "../../components/form/form-text-input";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useTranslation } from "react-i18next";
import FormDateInput from "../../components/form/form-date-input";
import FormSelectInput from "../../components/form/form-select-input";
import { GENDER_OPTIONS } from "../../services/constant";
import { useInviteUserService } from "../../services/api/users";
import type {
  QueryObserverResult,
  RefetchOptions,
} from "@tanstack/react-query";
import type { InfinityPaginationType } from "../../services/types/infinity-pagination-type";
import type { User } from "../../services/types/user";
import type { AxiosError } from "axios";
import type { ApiErrorResponse } from "../../services/types/common";

type InviteFormData = {
  email: string;
  first_name: string;
  last_name: string;
  birthday: Date;
  gender: string;
};

let validationSchema = yup.object({
  email: yup.string().email().required(),
  first_name: yup.string().required(),
  last_name: yup.string().required(),
  birthday: yup.date().required(),
  gender: yup.string().required(),
});

function InviteModal({
  onClose,
  refresh,
}: {
  onClose: () => void;
  refresh: () => void;
}) {
  const { t } = useTranslation();
  const toast = useToast();

  const { control, handleSubmit } = useForm<InviteFormData>({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      email: "",
      first_name: "",
      last_name: "",
    },
  });

  const onInviteSubmitSuccess = () => {
    toast({
      body: "Invite success",
      isAutoHide: true,
      autoHideDuration: 3000,
    });
    onClose();
    refresh();
  };

  const onInviteSubmitError = (error: AxiosError<ApiErrorResponse>) => {
    if (error.response?.data?.extra?.fields) {
      const [[firstKey, firstValue]] = Object.entries(
        error.response.data?.extra?.fields,
      );

      toast({
        body: `${firstValue}`,
        type: "error",
        isAutoHide: true,
        autoHideDuration: 3000,
      });
    } else {
      toast({
        body: `${error.response?.data?.message}`,
        type: "error",
        isAutoHide: true,
        autoHideDuration: 3000,
      });
    }
  };

  const inviteMutation = useInviteUserService(
    onInviteSubmitSuccess,
    onInviteSubmitError,
  );

  const onSubmit = (formData: InviteFormData) => {
    const data = {
      ...formData,
      birthday: formData.birthday.toLocaleDateString("en-CA").substring(0, 10),
    };
    inviteMutation.mutate(data);
  };

  return (
    <Layout
      header={
        <DialogHeader
          title="Invite User"
          subtitle="Invite new user to the application"
          onOpenChange={() => onClose()}
        />
      }
      content={
        <LayoutContent>
          <VStack gap={4}>
            <form onSubmit={handleSubmit(onSubmit)}>
              <FormTextInput<InviteFormData>
                control={control}
                name="email"
                label={t("email")}
                type="email"
              ></FormTextInput>
              <FormTextInput<InviteFormData>
                control={control}
                name="first_name"
                label={t("first_name")}
              ></FormTextInput>
              <FormTextInput<InviteFormData>
                control={control}
                name="last_name"
                label={t("last_name")}
              ></FormTextInput>
              <FormDateInput<InviteFormData>
                control={control}
                name="birthday"
                label={t("birthday")}
              ></FormDateInput>
              <FormSelectInput<InviteFormData>
                control={control}
                options={GENDER_OPTIONS}
                name="gender"
                label={t("gender")}
              ></FormSelectInput>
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
            />
          </HStack>
        </LayoutFooter>
      }
    />
  );
}

export default InviteModal;
