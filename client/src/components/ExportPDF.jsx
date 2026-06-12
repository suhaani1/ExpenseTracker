import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const ExportPDF = ({ transactions }) => {
  const generatePDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("SmartExpense AI Report", 14, 20);

    const tableData = transactions.map((t) => [
      t.type,
      t.category,
      t.amount,
      t.description,
      new Date(t.date).toLocaleDateString(),
    ]);

    autoTable(doc, {
      head: [
        [
          "Type",
          "Category",
          "Amount",
          "Description",
          "Date",
        ],
      ],
      body: tableData,
      startY: 30,
    });

    doc.save("expense-report.pdf");
  };

  return (
    <button
      onClick={generatePDF}
      className="bg-red-500 text-white px-4 py-2 rounded"
    >
      Export PDF
    </button>
  );
};

export default ExportPDF;