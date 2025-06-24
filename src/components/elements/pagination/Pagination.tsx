"use client";

import ReactPaginate from "react-paginate";
import clsx from "clsx";

type Props = {
    totalItems: number;
    itemsPerPage?: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    rangeLabel?: string;
    className?: string;
};

export const Pagination = ({ totalItems, itemsPerPage = 10, currentPage, onPageChange, rangeLabel = "", className }: Props) => {
    const pageCount = Math.max(Math.ceil(totalItems / itemsPerPage), 1);
    const from = itemsPerPage * (currentPage - 1) + 1;
    const to = Math.min(itemsPerPage * currentPage, totalItems);

    return (
        <nav className={clsx("flex flex-col items-center gap-3", className)}>
            <div className="text-sm">
                {totalItems}件中&nbsp;{from}〜{to}件を表示
                {rangeLabel}
            </div>

            <ReactPaginate
                breakLabel="…"
                nextLabel="&rsaquo;"
                previousLabel="&lsaquo;"
                marginPagesDisplayed={3}
                pageRangeDisplayed={1}
                forcePage={currentPage - 1}
                onPageChange={(e) => onPageChange(e.selected + 1)}
                pageCount={pageCount}
                containerClassName="flex items-center gap-2 select-none"
                pageClassName="w-8 h-8 rounded border border-accent text-accent flex items-center justify-center"
                pageLinkClassName="w-full h-full flex items-center justify-center"
                activeClassName="bg-accent text-white border-accent pointer-events-none"
                breakClassName="px-2"
                previousClassName="px-2 py-1 border rounded"
                nextClassName="px-2 py-1 border rounded"
                disabledClassName="opacity-40 pointer-events-none"
            />
        </nav>
    );
};
