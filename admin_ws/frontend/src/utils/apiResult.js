// The admin API client (api/adminApi.js `request`) answers a failure with { success: false, error }
// instead of throwing. Pages that use try/catch need it as an Error: `orThrow` makes it one,
// carrying the server's plain message (the technical detail is already in the console).
export function orThrow(data, fallback = 'Something went wrong. Please try again.') {
  if (!data || data.success === false) throw new Error(data?.error || fallback);
  return data;
}
