"use client";

import usePagination from "@/hooks/use-pagination";
import { cn } from "@/lib/utils";
import { ArrowLeft, ArrowRight } from "lucide-react";


export default function PaginationFooter({ className }: { className?: string; }) {
  const { handleNext, handlePrev, handlePageChange, page, totalPages } = usePagination({ totalItems: 45 });

  return <div className={cn("pagination-footer py-4 border-t border-solid border-[#EAECF0] mt-[40px]", className)}>
    <div className="pagination-footer-wrapper flex items-center justify-between">
      <button onClick={handlePrev} className="pagination-button">
        <ArrowLeft className="size-[15px]" />
        Previous
      </button>
      <ul className="pagination-pages flex items-center gap-2">
        {Array.from({ length: totalPages }).map((_, i) => {
          const pageNumber = i + 1;
          return (
            <li key={pageNumber}>
              <button
                onClick={() => handlePageChange(pageNumber)}
                className={`${page === pageNumber
                  ? "active"
                  : null
                  }`}
              >
                {pageNumber}
              </button>
            </li>
          );
        })}
      </ul>
      <button onClick={handleNext} className="pagination-button">
        Next
        <ArrowRight className="size-[15px]" />
      </button>
    </div>
  </div>
};