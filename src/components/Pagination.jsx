import React from "react";

function Pagination({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  onPrev,
  onNext,
}) {
  if (totalItems === 0) return null;

  const start = (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, totalItems);

  return (
    <div className="pagination">
      <p className="pagination-info">
        Showing {start}–{end} of {totalItems}
      </p>

      <div className="pagination-controls">
        <button
          type="button"
          className="pagination-btn"
          onClick={onPrev}
          disabled={currentPage === 1}
        >
          Previous
        </button>

        <span className="pagination-pages">
          Page {currentPage} of {totalPages}
        </span>

        <button
          type="button"
          className="pagination-btn"
          onClick={onNext}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>

      {totalPages > 1 && (
        <div className="pagination-numbers">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              type="button"
              className={`pagination-num${page === currentPage ? " active" : ""}`}
              onClick={() => onPageChange(page)}
              aria-current={page === currentPage ? "page" : undefined}
            >
              {page}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default Pagination;
