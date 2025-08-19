import ExcelJS from "exceljs";

export async function readExcelRow(filePath, rowNumber = 1, sheetName = "Sheet1") {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(filePath);
  const worksheet = workbook.getWorksheet(sheetName);

  const headerRow = worksheet.getRow(1);
  const headers = headerRow.values.slice(1); // Skip index 0

  const row = worksheet.getRow(rowNumber + 1); // Data starts from row 2
  const rowData = {};

  headers.forEach((header, index) => {
    rowData[header.trim()] = row.getCell(index + 1).text;
  });

  return rowData;
}
