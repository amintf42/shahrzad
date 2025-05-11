import * as XLSX from 'xlsx';

export const generateExcelReport = (data, csvHeaders, apiName) => {
    const preparedData = data.map((item, index) => {
        const obj = {};
        csvHeaders.forEach(header => {
            obj[header.label] = item[header.key];
        });
        return obj;
    });

    const ws = XLSX.utils.json_to_sheet(preparedData, { header: csvHeaders.map(h => h.label) });

    csvHeaders.forEach((header, index) => {
        ws['!cols'] = ws['!cols'] || [];
        ws['!cols'][index] = { wch: header.label.length + 2 };
        const headerCell = XLSX.utils.encode_cell({ c: index, r: 0 });
        ws[headerCell].s = {
            font: { bold: true }
        };
    });

    var wb = { Workbook: { Views: [{ RTL: true }] }, Sheets: {}, SheetNames: [] }

    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");

    XLSX.writeFile(wb, apiName + ".xlsx");
};