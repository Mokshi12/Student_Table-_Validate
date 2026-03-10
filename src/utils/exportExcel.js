import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

export function exportToExcel(students, filename = 'students') {
  const exportData = students.map((s, idx) => ({
    '#':    idx + 1,
    Name:   s.name,
    Email:  s.email,
    Age:    s.age,
  }));

  const worksheet = XLSX.utils.json_to_sheet(exportData);

  worksheet['!cols'] = [
    { wch: 5  },
    { wch: 25 },
    { wch: 35 },
    { wch: 8  },
  ];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Students');

  const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  const blob = new Blob([excelBuffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });

  saveAs(blob, `${filename}_${new Date().toISOString().slice(0, 10)}.xlsx`);
}
