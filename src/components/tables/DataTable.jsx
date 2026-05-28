export const DataTable = ({ columns, rows, keyField = "id", actions }) => (
  <div className="overflow-x-auto">
    <table className="min-w-full text-left text-sm">
      <thead>
        <tr className="border-b border-white/10 text-slate-400">
          {columns.map((col) => (
            <th key={col.key} className="px-3 py-3 font-medium">
              {col.label}
            </th>
          ))}
          {actions ? <th className="px-3 py-3">Actions</th> : null}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row[keyField]} className="border-b border-white/5">
            {columns.map((col) => (
              <td key={col.key} className="px-3 py-3 text-slate-200">
                {col.render ? col.render(row) : row[col.key]}
              </td>
            ))}
            {actions ? <td className="px-3 py-3">{actions(row)}</td> : null}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)
