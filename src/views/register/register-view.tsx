import {
  Button,
  Card,
  Heading,
  Layout,
  LayoutHeader,
  useToast,
} from "@astryxdesign/core";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import * as yup from "yup";
import { onFormError } from "../../common/helpers";
import FormDateInput from "../../components/form/form-date-input";
import FormSelectInput from "../../components/form/form-select-input";
import FormTextInput from "../../components/form/form-text-input";
import { useRegisterService } from "../../services/api/users";
import { GENDER_OPTIONS } from "../../services/constant";

type RegisterFormData = {
  email: string;
  password: string;
  repassword: string;
  first_name: string;
  last_name: string;
  company_name: string;
  birthday: Date;
  gender: string;
};

let validationSchema = yup.object({
  email: yup.string().email().required(),
  password: yup.string().required(),
  repassword: yup.string().required(),
  first_name: yup.string().required(),
  last_name: yup.string().required(),
  company_name: yup.string().required(),
  birthday: yup.date().required(),
  gender: yup.string().required(),
});

const RegisterView = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const toast = useToast();

  const { control, handleSubmit, reset } = useForm<RegisterFormData>({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      email: "",
      password: "",
      repassword: "",
      first_name: "",
      last_name: "",
      company_name: "",
      gender: "M",
    },
  });

  const onRegisterSuccess = () => {
    toast({
      body: "Register success",
      isAutoHide: true,
      autoHideDuration: 3000,
    });
    reset();
  };

  const registerMutation = useRegisterService(onRegisterSuccess, onFormError);

  const onSubmit = (formData: RegisterFormData) => {
    const data = {
      ...formData,
      birthday: formData.birthday.toLocaleDateString("en-CA").substring(0, 10),
    };
    registerMutation.mutate(data);
  };

  return (
    <div className="min-h-screen">
      <div className="min-h-screen flex justify-center items-center">
        <Card className="w-[500px]">
          <Layout
            header={
              <LayoutHeader hasDivider>
                <Heading level={3}>Register</Heading>
              </LayoutHeader>
            }
            content={
              <div className="p-4">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <FormTextInput<RegisterFormData>
                    control={control}
                    name="email"
                    label={t("email")}
                    type="email"
                  ></FormTextInput>
                  <FormTextInput<RegisterFormData>
                    control={control}
                    name="password"
                    label={t("password")}
                    type="password"
                  ></FormTextInput>
                  <FormTextInput<RegisterFormData>
                    control={control}
                    name="repassword"
                    label={t("repassword")}
                    type="password"
                  ></FormTextInput>
                  <FormTextInput<RegisterFormData>
                    control={control}
                    name="first_name"
                    label={t("first_name")}
                    type="text"
                  ></FormTextInput>
                  <FormTextInput<RegisterFormData>
                    control={control}
                    name="last_name"
                    label={t("last_name")}
                    type="text"
                  ></FormTextInput>
                  <FormTextInput<RegisterFormData>
                    control={control}
                    name="company_name"
                    label={t("company_name")}
                    type="text"
                  ></FormTextInput>
                  <FormDateInput<RegisterFormData>
                    control={control}
                    name="birthday"
                    label={t("birthday")}
                  ></FormDateInput>
                  <FormSelectInput<RegisterFormData>
                    control={control}
                    options={GENDER_OPTIONS}
                    name="gender"
                    label={t("gender")}
                  ></FormSelectInput>
                  <div className="flex justify-end">
                    <Button variant="primary" label="Submit" type="submit" />
                  </div>
                </form>
              </div>
            }
          ></Layout>
        </Card>
      </div>
    </div>
  );
};

export default RegisterView;
