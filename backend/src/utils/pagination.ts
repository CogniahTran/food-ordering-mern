export interface PaginationOptions {
  page?: string | number;
  limit?: string | number;
}

export interface PaginationResult {
  page: number;
  limit: number;
  skip: number;
}

const toPositiveInteger = (value: string | number | undefined, fallback: number): number => {
  const numeric = typeof value === 'string' ? parseInt(value, 10) : Number(value);
  if (Number.isNaN(numeric) || numeric <= 0) return fallback;
  return Math.floor(numeric);
};

export const getPagination = (
  options: PaginationOptions,
  defaults: { page?: number; limit?: number } = {}
): PaginationResult => {
  const page = toPositiveInteger(options.page, defaults.page ?? 1);
  const limit = toPositiveInteger(options.limit, defaults.limit ?? 10);

  return {
    page,
    limit,
    skip: (page - 1) * limit
  };
};
