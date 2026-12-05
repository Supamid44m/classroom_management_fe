import type { PaginatedResponse } from "./pagination";

export interface TableQuery {
  page: number;
  limit: number;
  sortBy?: string;
  order?: "asc" | "desc";
}

export type TableFetcher<T> = (query: TableQuery) => Promise<PaginatedResponse<T>>;
