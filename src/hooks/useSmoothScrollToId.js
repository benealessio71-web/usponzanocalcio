import { useCallback } from "react";

export const useSmoothScrollToId = () => {
  return useCallback(
    async (id, { offset = null, retries = 10, delay = 80 } = {}) => {
      const waitFor = async () => {
        for (let i = 0; i < retries; i++) {
          const el = document.getElementById(id);
          if (el) return el;
          await new Promise((r) => setTimeout(r, delay));
        }
        return null;
      };

      const el = await waitFor();
      if (!el) return;

      let headerOffset = offset;
      if (headerOffset == null) {
        const header =
          document.querySelector(".site-header") ||
          document.querySelector(".site-header__nav");
        headerOffset = header ? header.getBoundingClientRect().height : 0;
        headerOffset += 8;
      }

      const top =
        el.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top, behavior: "smooth" });
    },
    []
  );
};
