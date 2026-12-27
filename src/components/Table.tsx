import { Explanation } from "./Explanation";

interface TableTemplate {
    equalWidth: boolean;
    maxheight: number;
    caption: string;
    th: React.ReactNode[];
    td: React.ReactNode[][];
    highlightedRows: number[];
    disabledRows: number[];
    removeRows: number[];
    removeCols: number[];
    rowHeaders: boolean;
    explanation: React.ReactNode;
    explanations: React.ReactNode[];
}
export type TableType = Partial<TableTemplate>;

export const Table = ({ table, rowHeader }: { table: TableType, rowHeader?: boolean }) => {
    // Base cell border style – we'll use a subtle divider instead of full borders
    const cellPadding = "px-4 py-3";

    return (
        <div className="space-y-3">
            {/* Caption */}
            {table.caption && <h3 className="text-xl font-semibold">{table.caption}</h3>}

            {/* Scrollable container with max height */}
            <div className={`rounded-xl shadow-lg border border-[var(--full-color-200)] ${table.maxheight ? `overflow-auto`: ''}`}
                style={table.maxheight ? { "--max-height": `${table.maxheight}px` } as React.CSSProperties : undefined}>
                <table className={`w-full text-left text-sm ${table.equalWidth ? "table-fixed" : "table-auto"} bg-[var(--full-color-100)]`}>
                    {/* Table Head */}
                    {table.th && (<thead className="border-[var(--full-color-400)]">
                        <tr>
                            {table.th.map((item, itemIndex) =>
                                !table.removeCols?.includes(itemIndex + 1) && (
                                    <th key={itemIndex} className={`${cellPadding} font-semibold tracking-wider border-b border-[var(--full-color-400)]`}>
                                        {item}
                                    </th>
                                )
                            )}
                        </tr>
                    </thead>)}

                    {/* Table Body */}
                    <tbody className="divide-y divide-[var(--full-color-400)]">
                        {table.td?.map((row, rowIndex) => {
                            const rowNumber = rowIndex + 1;
                            const isHighlighted = table.highlightedRows?.includes(rowNumber);
                            const isDisabled = table.disabledRows?.includes(rowNumber);
                            const isRemoved = table.removeRows?.includes(rowNumber);

                            if (isRemoved) return null;

                            return (
                                <tr key={rowIndex}
                                    className={`transition-colors duration-150 even:bg-[var(--full-color-200)] hover:bg-[var(--full-color-300)]
                                        ${isHighlighted ? "bg-amber-50 dark:bg-amber-900/30 border-l-4 border-amber-500" : ""}
                                        ${isDisabled ? "opacity-50 line-through" : ""}`}>
                                    {row.map((item, itemIndex) => {
                                        const colNumber = itemIndex + 1;
                                        if (table.removeCols?.includes(colNumber)) return null;

                                        const isRowHeader = (table.rowHeaders || rowHeader) && itemIndex === 0;

                                        return (<td key={itemIndex} className={`${cellPadding} align-middle ${isRowHeader ? "font-bold" : ""}`}>
                                            {item}
                                        </td>);
                                    })}
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {/* Explanations */}
            {table.explanation && <Explanation example={table} />}
        </div>
    );
};