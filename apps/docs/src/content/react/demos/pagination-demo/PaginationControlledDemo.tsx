/** @jsxImportSource react */
import { useState } from "react";
import {
  Pagination,
  PaginationPageList,
  PaginationFirstTrigger,
  PaginationPrevTrigger,
  PaginationNextTrigger,
  PaginationLastTrigger,
} from "@ark-preset/react";

export default function PaginationControlledDemo() {
  const [page, setPage] = useState(5);

  return (
    <div>
      <div>
        <p className="text-sm text-muted-foreground mb-3">
          Controlled page: <span className="font-medium text-foreground">{page}</span>
        </p>
        <Pagination
          count={100}
          pageSize={10}
          page={page}
          onPageChange={(e) => setPage(e.page)}
          className="gap-1"
        >
          <PaginationFirstTrigger>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="11 17 6 12 11 7" />
              <polyline points="18 17 13 12 18 7" />
            </svg>
          </PaginationFirstTrigger>
          <PaginationPrevTrigger>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </PaginationPrevTrigger>
          <PaginationPageList />
          <PaginationNextTrigger>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </PaginationNextTrigger>
          <PaginationLastTrigger>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="13 17 18 12 13 7" />
              <polyline points="6 17 11 12 6 7" />
            </svg>
          </PaginationLastTrigger>
        </Pagination>
      </div>
    </div>
  );
}
