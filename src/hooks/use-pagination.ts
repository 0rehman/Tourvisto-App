"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

interface UsePaginationProps {
  totalItems: number;
}

function usePagination({ totalItems }: UsePaginationProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialPage = Number(searchParams.get("page")) || 1;
  const totalPages = Math.ceil(totalItems / 8);

  const [page, setPage] = useState<number>(initialPage);
  const [pushInUrl, setPushInUrl] = useState<boolean>(false);

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(page));
    if (!pushInUrl) return;
    router.push(`?${params.toString()}`, { scroll: false });
  }, [page, router, searchParams]);

  const handlePrev = () => {
    if (page > 1) setPage((prev) => prev - 1);
    setPushInUrl(true);
  };

  const handleNext = () => {
    if (page < totalPages) setPage((prev) => prev + 1);
    setPushInUrl(true);
  };

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) setPage(newPage);
    setPushInUrl(true);
  };

  return {
    page,
    totalPages,
    handlePrev,
    handleNext,
    handlePageChange,
  };
}

export default usePagination;
