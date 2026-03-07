'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState } from 'react';
import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';
export function Table({ data, columns, loading = false, emptyMessage = 'No data available', onRowClick, sortable = true }) {
    const [sortConfig, setSortConfig] = useState(null);
    const handleSort = (column) => {
        if (!sortable || !column.sortable)
            return;
        let direction = 'asc';
        if (sortConfig && sortConfig.key === column.key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key: column.key, direction });
    };
    const sortedData = React.useMemo(() => {
        if (!sortConfig)
            return data;
        return [...data].sort((a, b) => {
            const aValue = a[sortConfig.key];
            const bValue = b[sortConfig.key];
            if (aValue < bValue)
                return sortConfig.direction === 'asc' ? -1 : 1;
            if (aValue > bValue)
                return sortConfig.direction === 'asc' ? 1 : -1;
            return 0;
        });
    }, [data, sortConfig]);
    if (loading) {
        return (_jsxs("div", { className: "w-full p-8 text-center", children: [_jsx("div", { className: "animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto" }), _jsx("p", { className: "mt-4 text-gray-300", children: "Loading..." })] }));
    }
    if (data.length === 0) {
        return (_jsx("div", { className: "w-full p-8 text-center text-gray-200", children: emptyMessage }));
    }
    return (_jsx("div", { className: "overflow-x-auto", children: _jsxs("table", { className: "min-w-full divide-y divide-gray-200 dark:divide-gray-700", children: [_jsx("thead", { className: "bg-gray-50 dark:bg-gray-900", children: _jsx("tr", { children: columns.map((column) => (_jsx("th", { className: `
                  px-6 py-3 text-left text-xs font-medium text-gray-200 uppercase tracking-wider
                  ${column.sortable && sortable ? 'cursor-pointer select-none hover:bg-gray-100 dark:hover:bg-gray-800' : ''}
                `, style: { width: column.width }, onClick: () => handleSort(column), children: _jsxs("div", { className: "flex items-center space-x-1", children: [_jsx("span", { children: column.header }), column.sortable && sortable && (_jsx("span", { className: "ml-2", children: sortConfig?.key === column.key ? (sortConfig.direction === 'asc' ? (_jsx(ChevronUp, { className: "w-4 h-4" })) : (_jsx(ChevronDown, { className: "w-4 h-4" }))) : (_jsx(ChevronsUpDown, { className: "w-4 h-4 text-gray-200" })) }))] }) }, column.key))) }) }), _jsx("tbody", { className: "bg-white/10 backdrop-blur-sm divide-y divide-gray-200 dark:divide-gray-700", children: sortedData.map((row, rowIndex) => (_jsx("tr", { className: `
                ${onRowClick ? 'cursor-pointer hover:bg-white/10' : ''}
                transition-colors duration-150
              `, onClick: () => onRowClick?.(row), children: columns.map((column) => (_jsx("td", { className: "px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100", children: column.accessor ? column.accessor(row) : row[column.key] }, column.key))) }, rowIndex))) })] }) }));
}
