import * as XLSX from "xlsx";

const ExportExcel = ({
  transactions,
}) => {
  const exportExcel = () => {
    const worksheet =
      XLSX.utils.json_to_sheet(
        transactions
      );

    const workbook =
      XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Transactions"
    );

    XLSX.writeFile(
      workbook,
      "expense-report.xlsx"
    );
  };

  return (
    <button
      onClick={exportExcel}
      className="bg-green-500 text-white px-4 py-2 rounded"
    >
      Export Excel
    </button>
  );
};

export default ExportExcel;