import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { SpreadsheetFile, Workbook } from "@oai/artifact-tool";

const outputPath = fileURLToPath(
  new URL("../public/momentsbase_email_서식.xlsx", import.meta.url),
);

const workbook = Workbook.create();
const sheet = workbook.worksheets.add("수신자");

sheet.showGridLines = false;
sheet.getRange("A1:B1").values = [["이름", "이메일"]];
sheet.getRange("A1:B1").format = {
  fill: "#224248",
  font: { name: "Arial", bold: true, color: "#FFFFFF", size: 11 },
  horizontalAlignment: "center",
  verticalAlignment: "center",
  borders: { preset: "outside", style: "thin", color: "#224248" },
};
sheet.getRange("A2:B101").format = {
  font: { name: "Arial", size: 11, color: "#224248" },
  verticalAlignment: "center",
  borders: { preset: "inside", style: "thin", color: "#DCE6E8" },
};
sheet.getRange("A1:A101").format.columnWidth = 20;
sheet.getRange("B1:B101").format.columnWidth = 32;
sheet.getRange("A1:B1").format.rowHeight = 24;
sheet.getRange("A2:B101").format.rowHeight = 20;
sheet.freezePanes.freezeRows(1);

workbook.recalculate();

const output = await SpreadsheetFile.exportXlsx(workbook);
await fs.mkdir(fileURLToPath(new URL("../public/", import.meta.url)), {
  recursive: true,
});
await output.save(outputPath);

const verification = await workbook.inspect({
  kind: "table",
  range: "수신자!A1:B3",
  include: "values,formulas",
  tableMaxRows: 3,
  tableMaxCols: 2,
});

console.log(verification.ndjson);
