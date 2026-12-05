import type { PaginatedResponse } from "./pagination";

export interface TableQuery {
  page: number;
  limit: number;
  sortBy?: string;
  order?: "asc" | "desc";
  filters?: Record<string, unknown>;
}

export type TableSort = Pick<TableQuery, "sortBy" | "order">;

export type TableFetcher<T> = (query: TableQuery) => Promise<PaginatedResponse<T>>;
