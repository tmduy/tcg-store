"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

type Props = {
  children: React.ReactNode;
  initialSort?: string;
  initialMin?: string;
  initialMax?: string;
};

export function CatalogFilterAutoSubmit({ children, initialSort, initialMin, initialMax }: Props) {
  const router = useRouter();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const explicitSortRef = useRef(Boolean(initialSort));

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const form = wrapper?.querySelector<HTMLFormElement>("form.filterbar");
    if (!form) return;

    const apply = (removeSort = false) => {
      const params = new URLSearchParams();
      for (const [key, value] of new FormData(form).entries()) {
        const text = String(value);
        if (key !== "page" && text && !(removeSort && key === "sort")) params.set(key, text);
      }
      if (initialMin && !params.has("min")) params.set("min", initialMin);
      if (initialMax && !params.has("max")) params.set("max", initialMax);
      router.replace(`/products?${params.toString()}`, { scroll: false });
    };

    const onInput = (event: Event) => {
      const target = event.target as HTMLInputElement;
      if (target.name !== "q") return;
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => apply(), 450);
    };

    const onChange = (event: Event) => {
      const target = event.target as HTMLSelectElement;
      if (target.name === "sort") explicitSortRef.current = true;
      apply(target.name === "range" && !explicitSortRef.current);
    };

    const onSubmit = (event: SubmitEvent) => {
      event.preventDefault();
      if (timerRef.current) clearTimeout(timerRef.current);
      apply();
    };

    form.addEventListener("input", onInput);
    form.addEventListener("change", onChange);
    form.addEventListener("submit", onSubmit);
    return () => {
      form.removeEventListener("input", onInput);
      form.removeEventListener("change", onChange);
      form.removeEventListener("submit", onSubmit);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [router, initialMin, initialMax]);

  return <div ref={wrapperRef}>{children}</div>;
}
