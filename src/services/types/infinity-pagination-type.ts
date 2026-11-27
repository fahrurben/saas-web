export type InfinityPaginationType<T> = {
  next: number | null;
  previous: number | null;
  results: Array<T>;
};
