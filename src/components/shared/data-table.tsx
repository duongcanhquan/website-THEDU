"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Row = Record<string, string> & { id: string };

type Column<T extends Row> = {
  key: keyof T & string;
  header: string;
};

type DataTableProps<T extends Row> = {
  columns: Column<T>[];
  rows: T[];
  searchPlaceholder?: string;
  emptyTitle: string;
  emptyDescription: string;
  actions?: (row: T) => React.ReactNode;
};

const pageSize = 8;

export function DataTable<T extends Row>({
  columns,
  rows,
  searchPlaceholder = "Tìm kiếm",
  emptyTitle,
  emptyDescription,
  actions,
}: DataTableProps<T>) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return rows;
    return rows.filter((row) =>
      columns.some((column) => row[column.key].toLowerCase().includes(needle)),
    );
  }, [columns, query, rows]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const visible = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="rounded-xl border border-border/60 bg-card">
      <div className="flex flex-col gap-3 border-b border-border/60 p-4 sm:flex-row sm:items-center sm:justify-between">
        <Input
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setPage(1);
          }}
          placeholder={searchPlaceholder}
          aria-label={searchPlaceholder}
          className="h-11 sm:max-w-xs"
        />
        <p className="text-sm text-muted-foreground">{filtered.length} mục</p>
      </div>

      {visible.length === 0 ? (
        <div className="px-4 py-16 text-center">
          <p className="font-heading text-base font-semibold text-foreground">{emptyTitle}</p>
          <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">{emptyDescription}</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[32rem] text-left text-sm">
            <thead className="border-b border-border/60 text-muted-foreground">
              <tr>
                {columns.map((column) => (
                  <th key={column.key} scope="col" className="px-4 py-3 font-medium">
                    {column.header}
                  </th>
                ))}
                {actions ? (
                  <th scope="col" className="px-4 py-3 font-medium">
                    Thao tác
                  </th>
                ) : null}
              </tr>
            </thead>
            <tbody>
              {visible.map((row) => (
                <tr key={row.id} className="border-b border-border/60 last:border-0">
                  {columns.map((column) => (
                    <td key={column.key} className="px-4 py-3 text-foreground">
                      {row[column.key]}
                    </td>
                  ))}
                  {actions ? <td className="px-4 py-3">{actions(row)}</td> : null}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex items-center justify-between border-t border-border/60 px-4 py-3">
        <p className="text-sm text-muted-foreground">
          Trang {currentPage} / {pageCount}
        </p>
        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            className="h-11 cursor-pointer"
            disabled={currentPage <= 1}
            onClick={() => setPage((value) => Math.max(1, value - 1))}
          >
            Trước
          </Button>
          <Button
            type="button"
            variant="outline"
            className="h-11 cursor-pointer"
            disabled={currentPage >= pageCount}
            onClick={() => setPage((value) => value + 1)}
          >
            Sau
          </Button>
        </div>
      </div>
    </div>
  );
}
