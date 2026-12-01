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
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { onFormError } from "../../common/helpers";
import FormDateInput from "../../components/form/form-date-input";
import FormSelectInput from "../../components/form/form-select-input";
import FormTextInput from "../../components/form/form-text-input";
import { useInviteUserService } from "../../services/api/users";
import { GENDER_OPTIONS } from "../../services/constant";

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

  const inviteMutation = useInviteUserService(
    onInviteSubmitSuccess,
    onFormError,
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
