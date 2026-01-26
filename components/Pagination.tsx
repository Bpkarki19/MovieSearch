import React from 'react';

interface PaginationProps {
  current: number;
  total: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

const Pagination = ({ current, total, pageSize, onPageChange }: PaginationProps) => {
  const totalPages = Math.ceil(total / pageSize);

  let startPage: number;
  let endPage: number;

  if (totalPages <= 5) {
    startPage = 1;
    endPage = totalPages;
  } else if (current <= 3) {
    startPage = 1;
    endPage = 5;
  } else if (current + 2 >= totalPages) {
    startPage = totalPages - 4;
    endPage = totalPages;
  } else {
    startPage = current - 2;
    endPage = current + 2;
  }

  const pages = [];
  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <div className="flex items-center gap-4 text-base font-normal select-none">
      {/* Prev Arrow */}
      <button
        onClick={() => onPageChange(current - 1)}
        disabled={current === 1}
        className={`w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors`}
      >
        <span className="text-2xl leading-none pb-1">‹</span>
      </button>

      {/* Page Numbers */}
      <div className="flex items-center gap-2">
        {pages.map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`
                w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200
                ${page === current
                ? 'bg-[#1890FF] text-white'
                : 'text-gray-600 hover:text-black'
              }
            `}
          >
            {page}
          </button>
        ))}
      </div>

      {/* Next Arrow */}
      <button
        onClick={() => onPageChange(current + 1)}
        disabled={current === totalPages}
        className={`w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors`}
      >
        <span className="text-2xl leading-none pb-1">›</span>
      </button>
    </div>
  );
};

export default Pagination;
