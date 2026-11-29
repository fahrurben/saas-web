import type { AxiosError } from "axios";

export type ApiErrorResponse = {
  message: string;
  extra: { fields?: Record<string, string[]> };
};

export type OnSuccessCallback = (data: any) => void;
export type OnErrorCallback = (error: AxiosError<ApiErrorResponse>) => void;
export type FormDataType = { formData: Record<string, unknown> };
