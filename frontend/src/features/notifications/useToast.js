import { useMemo } from "react";
import { useDispatch } from "react-redux";
import { pushToast } from "./store/toastSlice";

// const toast = useToast(); toast.success("Saved");
export function useToast() {
  const dispatch = useDispatch();
  return useMemo(
    () => ({
      success: (message) => dispatch(pushToast({ type: "success", message })),
      error: (message) => dispatch(pushToast({ type: "error", message })),
      info: (message) => dispatch(pushToast({ type: "info", message })),
    }),
    [dispatch],
  );
}
