import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import FormTextInput from "../../components/form/form-text-input";
import {
  Button,
  Card,
  Heading,
  Layout,
  LayoutHeader,
} from "@astryxdesign/core";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../services/auth/auth-context";
import { useNavigate } from "react-router";
import { sleep } from "../../common/helpers";

type LoginFormData = {
  email: string;
  password: string;
};

let validationSchema = yup.object({
  email: yup.string().email().required(),
  password: yup.string().required(),
});

const LoginView = () => {
  const { t } = useTranslation();
  const { login } = useAuth();
  const navigate = useNavigate();

  const { control, handleSubmit } = useForm<LoginFormData>({
    resolver: yupResolver(validationSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: any) => {
    try {
      await login(data.email, data.password);
      await sleep(500);
      navigate("/");
    } catch (e) {
      alert((e as Error).message);
    }
  };

  return (
    <div className="min-h-screen">
      <div className="min-h-screen flex justify-center items-center">
        <Card className="w-[300px]">
          <Layout
            header={
              <LayoutHeader hasDivider>
                <Heading level={3}>Login</Heading>
              </LayoutHeader>
            }
            content={
              <div className="p-4">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <FormTextInput<LoginFormData>
                    control={control}
                    name="email"
                    label={t("email")}
                    type="email"
                  ></FormTextInput>
                  <FormTextInput<LoginFormData>
                    control={control}
                    name="password"
                    label={t("password")}
                    type="password"
                  ></FormTextInput>
                  <div className="flex justify-between">
                    <a href="/register">Register</a>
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

export default LoginView;
