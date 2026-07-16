"use client";
import { useRouter } from "next/navigation";

export const useHandleRedirect = () => {
  const router = useRouter();

  const handleRedirect = (data) => {
    if (!data) return;

    const title = data.title || data.name || data.original_name;
    if (!title || !data.id) return;

    const slug = title
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");

    if (data.name) {
      router.push(`/tv/${data.id}?title=${encodeURIComponent(slug)}`);
    } else if (data.title) {
      router.push(`/movie/${data.id}?title=${encodeURIComponent(slug)}`);
    }
  };

  return handleRedirect;
};
