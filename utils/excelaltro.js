import xlsx from 'xlsx';
import path from 'path';

export class ExcelUtil {
  static getData(rowNum) {
    const filePath = path.resolve('data', 'altoraBank.xlsx'); // ✅ Correct path now
    const workbook = xlsx.readFile(filePath);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const jsonData = xlsx.utils.sheet_to_json(sheet); // rows as array of objects

    return jsonData[rowNum]; // e.g., { Username: 'admin', Password: 'admin' }
  }
}
