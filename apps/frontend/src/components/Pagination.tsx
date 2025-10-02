'use client';

import React from 'react';

export default function Pagination({
  page,
  totalResults,
  onPageChange
}: {
  page: number;
  totalResults: number;
  onPageChange: (p: number) => void;
}) {
  const totalPages = Math.ceil((totalResults || 0) / 10);
  if (totalPages <= 1) return null;

  return (
    <div className="pager">
      <button
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className="btn-ghost disabled:opacity-50"
      >
        Prev
      </button>

      <div className="text-sm small">
        Page <strong className="mx-1">{page}</strong> of <strong>{totalPages}</strong>
      </div>

      <button
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className="btn-ghost disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
}
