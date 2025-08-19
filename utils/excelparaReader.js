

import xlsx from 'xlsx';
import path from 'path';

export async function readExcelRow(filePath, rowIndex, sheetName = 'Sheet1') {
  const absolutePath = path.resolve(filePath);
  const workbook = xlsx.readFile(absolutePath);

  const sheet = workbook.Sheets[sheetName];
  if (!sheet) {
    throw new Error(`Sheet "${sheetName}" not found in ${filePath}`);
  }

  // Parse all cells as string (avoids number issues like phone, zip)
  const data = xlsx.utils.sheet_to_json(sheet, { raw: false });

  if (rowIndex >= data.length) {
    throw new Error(`Row index ${rowIndex} out of bounds`);
  }

  return data[rowIndex];
}
