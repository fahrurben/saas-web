import { useToast } from "@astryxdesign/core";
import type { AxiosError } from "axios";
import type { ApiErrorResponse } from "../services/types/common";
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";
import { clsx, type ClassValue } from "clsx";
import moment from "moment";

export function boolLabel(val: boolean): string {
  return val === true ? "Yes" : "No";
}

export function sleep(ms: number) {
  new Promise((resolve) => setTimeout(resolve, ms));
}

export const onFormError = (error: AxiosError<ApiErrorResponse>) => {
  const toast = useToast();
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

export function debounceValue<T>(value: T, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatStdDate(date: Date | null) {
  if (date === null) {
    return "";
  }
  return moment(date).format("DD MMM YYYY");
}
