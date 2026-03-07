import React from 'react';
export interface Column<T> {
    key: string;
    header: string;
    accessor?: (row: T) => React.ReactNode;
    sortable?: boolean;
    width?: string;
}
export interface TableProps<T> {
    data: T[];
    columns: Column<T>[];
    loading?: boolean;
    emptyMessage?: string;
    onRowClick?: (row: T) => void;
    sortable?: boolean;
}
export declare function Table<T extends Record<string, any>>({ data, columns, loading, emptyMessage, onRowClick, sortable }: TableProps<T>): import("react/jsx-runtime").JSX.Element;
