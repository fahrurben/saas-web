import { Button, Heading, HStack, useToast, VStack } from "@astryxdesign/core";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import * as yup from "yup";
import {
  useGetMyProfileService,
  useUpdateProfileService,
} from "../../services/api/profile";
import { onFormError } from "../../common/helpers";
import FormTextInput from "../../components/form/form-text-input";
import FormDateInput from "../../components/form/form-date-input";
import FormSelectInput from "../../components/form/form-select-input";
import { GENDER_OPTIONS } from "../../services/constant";
import { useEffect } from "react";

type UpdateProfileFormData = {
  first_name: string;
  last_name: string;
  birthday: Date;
  gender: string;
};

let validationSchema = yup.object({
  first_name: yup.string().required(),
  last_name: yup.string().required(),
  birthday: yup.date().required(),
  gender: yup.string().required(),
});

const UpdateProfileView = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const toast = useToast();

  const { control, handleSubmit, reset } = useForm<UpdateProfileFormData>({
    resolver: yupResolver(validationSchema),
  });

  const { data: profile, refetch } = useGetMyProfileService();

  useEffect(() => {
    if (profile) {
      console.log(profile);
      reset({
        first_name: profile.user.first_name,
        last_name: profile.user.last_name,
        birthday: profile.birthday,
        gender: profile.gender,
      });
    }
  }, [profile]);

  const onRegisterSuccess = () => {
    toast({
      body: "Update profile success",
      isAutoHide: true,
      autoHideDuration: 3000,
    });
    reset();
  };

  const updateProfileMutation = useUpdateProfileService(
    onRegisterSuccess,
    onFormError,
  );

  const onSubmit = (formData: UpdateProfileFormData) => {
    const data = {
      ...formData,
      birthday: formData.birthday.toLocaleDateString("en-CA").substring(0, 10),
    };
    updateProfileMutation.mutate(data);
  };

  return (
    <div>
      <VStack gap={4} padding={6}>
        <Heading level={2}>Profile</Heading>
        <form onSubmit={handleSubmit(onSubmit)}>
          <FormTextInput<UpdateProfileFormData>
            control={control}
            name="first_name"
            label={t("first_name")}
            type="text"
          ></FormTextInput>
          <FormTextInput<UpdateProfileFormData>
            control={control}
            name="last_name"
            label={t("last_name")}
            type="text"
          ></FormTextInput>

          <FormDateInput<UpdateProfileFormData>
            control={control}
            name="birthday"
            label={t("birthday")}
          ></FormDateInput>
          <FormSelectInput<UpdateProfileFormData>
            control={control}
            options={GENDER_OPTIONS}
            name="gender"
            label={t("gender")}
          ></FormSelectInput>
          <div className="flex justify-end">
            <Button
              variant="primary"
              label="Submit"
              type="submit"
              onClick={handleSubmit(onSubmit)}
            />
          </div>
        </form>
      </VStack>
    </div>
  );
};

export default UpdateProfileView;
