import type { jsPDF } from "jspdf";
import { documentColors, loadBrandLogo } from "@/lib/document-brand";
import { ATECH } from "@/lib/atech";

export type TimetableRow = { course: string; title: string; day: string; time: string; venue: string };

function letterhead(doc: jsPDF, logo: string | null) {
  const W = doc.internal.pageSize.getWidth();
  const { deep, blue, yellow } = documentColors;
  doc.setFillColor(...deep); doc.rect(0, 0, W, 4, "F");
  if (logo) doc.addImage(logo, "PNG", 16, 9, 28, 23.8);
  doc.setTextColor(...deep); doc.setFont("helvetica", "bold"); doc.setFontSize(20);
  doc.text(ATECH.name.toUpperCase(), 50, 18);
  doc.setFont("helvetica", "normal"); doc.setFontSize(9); doc.setTextColor(...blue);
  doc.text(ATECH.tagline.toUpperCase(), 50, 24);
  doc.setTextColor(80, 90, 110);
  doc.text(ATECH.address, 50, 29.5);
  doc.setTextColor(...deep); doc.setFont("helvetica", "bold"); doc.setFontSize(14);
  doc.text("CLASS TIMETABLE", W - 16, 18, { align: "right" });
  doc.setFont("helvetica", "normal"); doc.setFontSize(8.5);
  doc.text(`Issued ${new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" })}`, W - 16, 24, { align: "right" });
  doc.setDrawColor(...yellow); doc.setLineWidth(1.6); doc.line(16, 37, W - 16, 37);
  doc.setDrawColor(...blue); doc.setLineWidth(0.5); doc.line(16, 39.2, W - 16, 39.2);
}

/** A-TECH timetable PDF on the official letterhead (landscape A4). */
export async function downloadTimetable(rows: TimetableRow[]) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ orientation: "landscape", format: "a4" });
  const width = doc.internal.pageSize.getWidth();
  const height = doc.internal.pageSize.getHeight();
  const logo = await loadBrandLogo();
  const cols = [{ label: "COURSE", x: 20, w: 70 }, { label: "CLASS", x: 92, w: 60 }, { label: "DAY", x: 154, w: 34 }, { label: "TIME", x: 190, w: 38 }, { label: "VENUE", x: 230, w: 47 }];
  const footer = () => {
    doc.setDrawColor(...documentColors.yellow); doc.setLineWidth(0.6);
    doc.line(16, height - 16, width - 16, height - 16);
    doc.setTextColor(...documentColors.blue); doc.setFont("helvetica", "normal"); doc.setFontSize(8);
    doc.text(`${ATECH.name} · ${ATECH.address} · Published by A-TECH administration`, width / 2, height - 10, { align: "center" });
    doc.setFillColor(...documentColors.deep); doc.rect(0, height - 4, width, 4, "F");
  };
  const header = () => {
    letterhead(doc, logo);
    doc.setFillColor(...documentColors.deep);
    doc.rect(16, 46, width - 32, 9, "F");
    doc.setTextColor(...documentColors.yellow); doc.setFont("helvetica", "bold"); doc.setFontSize(9);
    cols.forEach((c) => doc.text(c.label, c.x, 52));
    footer();
    return 62;
  };
  let y = header();
  doc.setFontSize(9);
  if (rows.length === 0) { doc.setTextColor(...documentColors.deep); doc.text("No courses are currently open.", width / 2, y, { align: "center" }); }
  rows.forEach((row, i) => {
    doc.setFont("helvetica", "normal"); doc.setFontSize(9);
    const cells = [row.course, row.title, row.day, row.time, row.venue].map((v, k) => doc.splitTextToSize(v || "-", cols[k]!.w - 2) as string[]);
    const h = Math.max(...cells.map((c) => c.length)) * 4.5 + 3;
    if (y + h > height - 22) { doc.addPage(); y = header(); doc.setFont("helvetica", "normal"); doc.setFontSize(9); }
    if (i % 2 === 0) { doc.setFillColor(234, 241, 252); doc.rect(16, y - 5, width - 32, h, "F"); }
    doc.setTextColor(...documentColors.deep);
    cells.forEach((c, k) => doc.text(c, cols[k]!.x, y));
    y += h;
  });
  doc.save("ATECH_Class_Timetable.pdf");
}
