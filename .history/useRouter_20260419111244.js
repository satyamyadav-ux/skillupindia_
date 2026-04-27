import { useState } from "react";

/**
 * Simple client-side router hook.
 * Returns: { page, params, navigate }
 */
export function useRouter() {
  const [route, setRoute] = useState({ page: "index", params: {} });

  function navigate(page, params = {}) {
    setRoute({ page, params });
    window.scrollTo(0, 0);
  }

  return { page: route.page, params: route.params, navigate };
}