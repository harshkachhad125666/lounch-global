import * as XLSX from "xlsx";

export const exportProductsToExcel = (products) => {
  const rows = products.map((product) => ({
    Name: product.name,
    Category: product.category || "Uncategorized",
    Price: product.price,
    Quantity: product.quantity,
    Supplier: product.supplier,
    Barcode: product.barcode || "",
    CreatedDate: new Date(product.created_at || product.createdAt).toLocaleString()
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Products");
  XLSX.writeFile(workbook, "products.xlsx");
};
