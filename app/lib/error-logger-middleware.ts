import { isRejectedWithValue, isFulfilled } from "@reduxjs/toolkit";
import type { MiddlewareAPI, Middleware } from "@reduxjs/toolkit";
import { toast } from "sonner";

type ErrorResponse = {
  status: number;
  type: string;
  error: string;
  messages: {
    [key: string]: string[];
  };
};

/**
 * Type guard to check if the payload matches the ErrorResponse structure
 */
const isErrorResponse = (payload: any): payload is ErrorResponse => {
  return (
    payload &&
    typeof payload === "object" &&
    typeof payload.status === "number" &&
    typeof payload.error === "string"
  );
};

/**
 * Log a warning and show a toast!
 */
export const errorLoggerMiddleware: Middleware =
  (api: MiddlewareAPI) => (next) => (action) => {
    // Check if the action is rejected with value
    if (isRejectedWithValue(action)) {
      const errorAction = action as {
        payload: { status: number; data: ErrorResponse };
      };
      const { status, type, messages, error } = errorAction.payload.data;

      toast.error(`${status} - ${type}`, {
        description: messages ? Object.values(messages)[0] : error,
      });
    }

    // To handle request 200 OK but with error data
    if (isFulfilled(action) && isErrorResponse(action.payload)) {
      const { status, type, messages, error } = action.payload;
      toast.error(`${status} - ${type}`, {
        description: messages ? Object.values(messages)[0] : error,
      });
    }

    return next(action);
  };
