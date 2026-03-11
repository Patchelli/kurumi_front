import React, { memo, ReactNode, useMemo } from "react";
import { TableSkeleton } from "../tableSkeleton/tableSkeleton";
import { useTranslation } from "react-i18next";

export type TableColumn = {
  header: ReactNode;
  headerTitle?: string;
  data: string;
  size?: number;
  cell?: (row: any, index?: number) => ReactNode;
};

const getNestedValue = (obj: any, path: string): any => {
  return path.split(".").reduce((current, key) => current?.[key], obj);
};

type Props = {
  data: any[];
  columns: TableColumn[];
  isLoading?: boolean;
  caption?: string;
};

const Table = memo(({ data, columns, isLoading, caption }: Props) => {
  const { t } = useTranslation();

  const columnStyles = useMemo(() => {
    const totalSize = columns.reduce((sum, col) => sum + (col.size ?? 1), 0);

    return columns.map((col) => ({
      width: `${(((col.size ?? 1) / totalSize) * 100).toFixed(2)}%`,
    }));
  }, [columns]);

  if (isLoading) {
    return <TableSkeleton />;
  }

  if (!data || data.length === 0) {
    return (
      <div className="flex justify-center items-center py-8 bg-white rounded-xl w-full h-[10rem]">
        <span className="text-neutral-700 text-[1.25rem]">
          {t("Table.NoSpotsFound")}
        </span>
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-[600px] border-collapse">
        {caption ? <caption className="sr-only">{caption}</caption> : null}

        <colgroup>
          {columnStyles.map((style, index) => (
            <col key={index} style={style} />
          ))}
        </colgroup>

        <thead>
          <tr className="border-b border-[#CCCCCC] rounded-t-md">
            {columns.map((col, idx) => (
              <th
                key={idx}
                scope="col"
                title={col.headerTitle}
                className="text-[0.75rem] md:text-[0.875rem] font-semibold text-gray-600 px-2 md:px-5 py-2 text-left"
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody aria-label="Dados da tabela">
          {data.map((row, index) => (
            <tr
              key={row.id || index}
              className="border-b border-[#CCCCCC] rounded-t-md bg-white hover:bg-gray-50"
            >
              {columns.map((col, i) => {
                const value = col.cell ? undefined : getNestedValue(row, col.data);

                return (
                  <td
                    key={i}
                    className="px-2 md:px-4 py-3 text-xs md:text-sm text-gray-700 min-w-0"
                  >
                    <span
                      title={col.cell ? undefined : String(value ?? "N/A")}
                      className="block text-[0.75rem] md:text-[0.875rem] truncate text-ellipsis"
                    >
                      {col.cell ? col.cell(row, index) : value ?? "N/A"}
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});

export default Table;
