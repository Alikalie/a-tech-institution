import { brandFrame, documentColors, loadBrandLogo } from "@/lib/document-brand";

export type TimetableRow = { course: string; title: string; day: string; time: string; venue: string };

/** Branded A-TECH timetable PDF (landscape A4). */
export async function downloadTimetable(rows: TimetableRow[]) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ orientation: "landscape", format: "a4" });
  const width = doc.internal.pageSize.getWidth();
  const height = doc.internal.pageSize.getHeight();
  const logo = await loadBrandLogo();
  const cols = [{ label: "COURSE", x: 20, w: 70 }, { label: "CLASS", x: 92, w: 60 }, { label: "DAY", x: 154, w: 34 }, { label: "TIME", x: 190, w: 38 }, { label: "VENUE", x: 230, w: 47 }];
  const header = () => {
    brandFrame(doc, "Class Timetable", "OFFICIAL SCHEDULE OF CLASSES");
    if (logo) { doc.setFillColor(...documentColors.paper); doc.roundedRect(60, 7, 22, 20, 3, 3, "F"); doc.addImage(logo, "PNG", 61.5, 8.4, 19, 16.2); }
    doc.setFillColor(...documentColors.deep);
    doc.rect(16, 54, width - 32, 9, "F");
    doc.setTextColor(...documentColors.yellow);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    cols.forEach((c) => doc.text(c.label, c.x, 60));
    return 70;
  };
  let y = header();
  doc.setFontSize(9);
  if (rows.length === 0) { doc.setTextColor(...documentColors.deep); doc.text("No classes scheduled yet.", width / 2, y, { align: "center" }); }
  rows.forEach((row, i) => {
    doc.setFont("helvetica", "normal");
    const cells = [row.course, row.title, row.day, row.time, row.venue].map((v, k) => doc.splitTextToSize(v || "-", cols[k]!.w - 2) as string[]);
    const h = Math.max(...cells.map((c) => c.length)) * 4.5 + 3;
    if (y + h > height - 30) { doc.addPage(); y = header(); doc.setFont("helvetica", "normal"); doc.setFontSize(9); }
    if (i % 2 === 0) { doc.setFillColor(234, 241, 252); doc.rect(16, y - 5, width - 32, h, "F"); }
    doc.setTextColor(...documentColors.deep);
    cells.forEach((c, k) => doc.text(c, cols[k]!.x, y));
    y += h;
  });
  doc.setDrawColor(...documentColors.yellow);
  doc.setLineWidth(0.6);
  doc.line(16, height - 28, width - 16, height - 28);
  doc.setTextColor(...documentColors.blue);
  doc.setFontSize(8);
  doc.text(`Published by A-TECH administration · Generated ${new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}`, width / 2, height - 22, { align: "center" });
  doc.save("ATECH_Class_Timetable.pdf");
}
