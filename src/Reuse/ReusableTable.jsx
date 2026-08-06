import React from "react";

const ReusableTable = ({
  columns,
  data,
  renderActions,
  maxHeight = "550px",
}) => {
  return (
    <div
      className="overflow-x-auto overflow-y-auto border border-gray-200 rounded-xl"
      style={{ maxHeight }}
    >
      <table className="min-w-[2200px] w-full border-collapse">

        <thead className="sticky top-0 z-10 bg-gray-50 border-b border-gray-200">
          <tr>
            {renderActions && (
              <th className="px-6 py-5 text-left text-lg font-semibold text-gray-700 whitespace-nowrap">
                Action
              </th>
            )}

            {columns.map((col) => (
              <th
                key={col.key}
                className="px-6 py-5 text-left text-lg font-semibold text-gray-700 whitespace-nowrap"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.length > 0 ? (
            data.map((row, index) => (
              <tr
                key={row.id || index}
                className="border-b border-gray-200 hover:bg-gray-50"
              >
                {renderActions && (
                  <td className="px-6 py-5 text-center whitespace-nowrap">
                    {renderActions(row)}
                  </td>
                )}

                {columns.map((col) => (
                  <td
                    key={col.key}
                    className="px-6 py-5 text-base text-gray-600 whitespace-nowrap"
                  >
                    {col.render
                      ? col.render(row[col.key], row)
                      : row[col.key]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={columns.length + (renderActions ? 1 : 0)}
                className="py-10 text-center text-gray-500"
              >
                No Data Found
              </td>
            </tr>
          )}
        </tbody>

      </table>
    </div>
  );
};

export default ReusableTable;