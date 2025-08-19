export function validateFilters<T extends Record<string, unknown>>(
  data: T,
): Partial<T> {
  return Object.fromEntries(
    Object.entries(data)
      .map(([key, value]) => {
        if (
          typeof value === 'object' &&
          value !== null &&
          !Array.isArray(value)
        ) {
          const nested = validateFilters(value as Record<string, unknown>);
          return Object.keys(nested).length > 0 ? [key, nested] : null;
        }

        if (value === null) {
          return null;
        }
        if (typeof value === 'string' && value.trim() === '') {
          return null;
        }
        if (
          Array.isArray(value) &&
          !value.some(el => el !== null && el !== '')
        ) {
          return null;
        }

        return [key, value];
      })
      .filter(Boolean) as [string, unknown][],
  ) as Partial<T>;
}
