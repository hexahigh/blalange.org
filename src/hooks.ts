import type { HandleClientError } from "@sveltejs/kit/hooks";

export const handleError: HandleClientError = async ({ event, error }) => {
    console.error(error);
    const err = error as Error;
    const stacktrace = err.stack || 'Stack trace unavailable';
    return {
      message: err.message,
    }
  };