"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function ReviewLegacyLinks({ links }: { links: { id: string; href: string }[] }) {
  const router = useRouter();

  useEffect(() => {
    const followLegacyLink = () => {
      const hash = window.location.hash.slice(1);
      const link = links.find(({ id }) => id === hash || hash.startsWith(`${id}-`));
      if (link) router.replace(link.href + (hash === link.id ? "" : `#${hash}`));
    };
    followLegacyLink();
    window.addEventListener("hashchange", followLegacyLink);
    return () => window.removeEventListener("hashchange", followLegacyLink);
  }, [links, router]);

  return null;
}
