import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ClarityModule } from '@clr/angular';
import { ExcelService } from '../excel.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ClarityModule, CommonModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'], // ✅ fixed "styleUrl" -> "styleUrls"
})
export class HomeComponent implements OnInit {
  empCode: string = '';
  headers: string[] = [];
  allRows: any[] = [];
  results: any[] = [];
  errorMsg = '';

  constructor(private excelService: ExcelService) {}

  async ngOnInit() {
    try {
      const { headers, rows } = await this.excelService.loadExcel('assets/emp.xlsx');
      this.headers = headers;
      this.allRows = rows;
      console.log('Excel loaded successfully:', this.allRows);
    } catch (error) {
      this.errorMsg = '❌ Failed to load Excel file.';
      console.error(error);
    }
  }

  searchEmployee() {
    const code = this.empCode.trim().toLowerCase();
    if (!code) {
      this.results = [];
      return;
    }
    this.results = this.allRows.filter(
      (r) => (r['emp id'] || '').toString().toLowerCase() === code
    );
  }
}
