import type { ReactNode } from 'react';

/** Tabla editorial nativa: MDX no interpreta tablas GFM por defecto. */
export function DocTable({ label, columns, rows, codeColumns = [] }: {
  label: string;
  columns: readonly string[];
  rows: readonly (readonly ReactNode[])[];
  /** Zero-based columns containing commands, tokens or code identifiers. */
  codeColumns?: readonly number[];
}) {
  const content = (cell: ReactNode, column: number) => codeColumns.includes(column) && (typeof cell === 'string' || typeof cell === 'number')
    ? <code>{cell}</code> : cell;
  return (
    <div className="avila-doc-table-wrap" role="region" aria-label={label} tabIndex={0}>
      <table className="avila-doc-table" aria-label={label}>
        <thead><tr>{columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
        <tbody>{rows.map((row, index) => (
          <tr key={index}>{row.map((cell, cellIndex) => cellIndex === 0
            ? <th key={cellIndex} scope="row">{content(cell, cellIndex)}</th> : <td key={cellIndex}>{content(cell, cellIndex)}</td>)}</tr>
        ))}</tbody>
      </table>
    </div>
  );
}
