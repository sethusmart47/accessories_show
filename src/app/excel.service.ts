import { Injectable } from '@angular/core';
import * as XLSX from 'xlsx';

@Injectable({
  providedIn: 'root',
})
export class ExcelService {
  constructor() {}

  async loadExcel(filePath: string): Promise<{ headers: string[]; rows: any[] }> {
    const response = await fetch(filePath);
    const arrayBuffer = await response.arrayBuffer();
    const data = new Uint8Array(arrayBuffer);
    const workbook = XLSX.read(data, { type: 'array' });

    const firstSheet = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[firstSheet];

    // Convert worksheet to raw 2D array
    const jsonData = XLSX.utils.sheet_to_json<string[]>(worksheet, { header: 1 });

    if (!jsonData.length) {
      return { headers: [], rows: [] };
    }

    const headers = jsonData[0] as string[];
    const rows = jsonData.slice(1).map((row: any[]) => {
      const rowObj: Record<string, any> = {};
      headers.forEach((h, i) => {
        const key = h ? h.toString().trim().toLowerCase() : `col_${i}`;
        rowObj[key] = row[i] ?? '';
      });
      return rowObj;
    });

    return { headers, rows };
  }
}
