import jsPDF from "jspdf";
import { formatCurrency } from "./currency";

export const downloadInvoicePdf = (bill) => {
  const doc = new jsPDF();
  let y = 20;

  doc.setFontSize(18);
  doc.text("RetailFlow Invoice", 20, y);
  y += 10;

  doc.setFontSize(11);
  doc.text(`Invoice: ${bill.bill_number || bill.billNumber}`, 20, y);
  y += 8;
  doc.text(`Customer: ${bill.customer_name || bill.customerName}`, 20, y);
  y += 8;
  doc.text(`Date: ${new Date(bill.created_at || bill.createdAt).toLocaleString()}`, 20, y);
  y += 12;

  (bill.items || []).forEach((item) => {
    const row = `${item.productName} x${item.quantity} - ${formatCurrency(item.lineTotal)}`;
    doc.text(row, 20, y);
    y += 8;
  });

  y += 6;
  doc.text(`Subtotal: ${formatCurrency(bill.subtotal)}`, 20, y);
  y += 8;
  doc.text(`GST: ${formatCurrency(bill.gst)}`, 20, y);
  y += 8;
  doc.text(`Grand Total: ${formatCurrency(bill.grand_total || bill.grandTotal)}`, 20, y);

  doc.save(`${bill.bill_number || "invoice"}.pdf`);
};

export const printInvoice = (bill) => {
  const html = `
    <html>
      <head><title>${bill.bill_number}</title></head>
      <body>
        <h2>RetailFlow Invoice</h2>
        <p><strong>Invoice:</strong> ${bill.bill_number}</p>
        <p><strong>Customer:</strong> ${bill.customer_name}</p>
        <p><strong>Date:</strong> ${new Date(bill.created_at).toLocaleString()}</p>
        <hr />
        ${(bill.items || [])
          .map(
            (item) =>
              `<p>${item.productName} x${item.quantity} = ${formatCurrency(item.lineTotal)}</p>`
          )
          .join("")}
        <hr />
        <p><strong>Total:</strong> ${formatCurrency(bill.grand_total)}</p>
      </body>
    </html>
  `;

  const printWindow = window.open("", "_blank");
  printWindow.document.write(html);
  printWindow.document.close();
  printWindow.print();
};
