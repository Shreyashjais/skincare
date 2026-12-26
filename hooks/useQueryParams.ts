import { useOptimistic, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function useQueryParams() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();
  // updates the UI at once, before the server responds
  const [query, setQuery] = useOptimistic(searchParams.toString());

  const update = (change: (params: URLSearchParams) => void) => {
    const params = new URLSearchParams(query);
    change(params);
    params.delete("page");
    const next = params.toString();

    startTransition(() => {
      setQuery(next);
      router.replace(next ? `${pathname}?${next}` : pathname, { scroll: false });
    });
  };

  return { params: new URLSearchParams(query), update };
}