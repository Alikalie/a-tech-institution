import type { jsPDF } from "jspdf";
import { documentColors, loadBrandLogo } from "@/lib/document-brand";
import type { CertificateValues } from "./certificate-rules";
export type { CertificateValues } from "./certificate-rules";

type RGB = readonly [number, number, number];
const gold: RGB = [212, 160, 23];
const lightBlue: RGB = [41, 121, 214];

/** Filled shape bounded by a smooth curve: top edge y=f(x) closed down/up to `base`. */
function band(doc: jsPDF, x0: number, x1: number, f: (x: number) => number, base: number, color: RGB) {
  const pts: [number, number][] = [];
  for (let i = 0; i <= 60; i++) { const x = x0 + ((x1 - x0) * i) / 60; pts.push([x, f(x)]); }
  pts.push([x1, base], [x0, base]);
  const rel = pts.slice(1).map((p, i) => [p[0] - pts[i]![0], p[1] - pts[i]![1]]);
  doc.setFillColor(...color);
  doc.lines(rel, pts[0]![0], pts[0]![1], [1, 1], "F", true);
}
function curve(doc: jsPDF, x0: number, x1: number, f: (x: number) => number, color: RGB, w: number) {
  doc.setDrawColor(...color); doc.setLineWidth(w);
  let px = x0, py = f(x0);
  for (let i = 1; i <= 60; i++) { const x = x0 + ((x1 - x0) * i) / 60; const y = f(x); doc.line(px, py, x, y); px = x; py = y; }
}

export async function downloadCertificate(values: CertificateValues) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ orientation: "landscape", format: "a4" });
  const W = 297, H = 210;
  const logo = await loadBrandLogo();
  const { deep, blue, yellow, paper } = documentColors;

  // Top navy header with sweeping blue bands and gold trim
  const topEdge = (x: number) => 38 + 14 * Math.sin((x / W) * Math.PI * 1.15 + 0.2);
  band(doc, 0, W, (x) => topEdge(x) + 6, 0, lightBlue);
  band(doc, 0, W, (x) => topEdge(x) + 2, 0, blue);
  band(doc, 0, W, topEdge, 0, deep);
  curve(doc, 0, W, (x) => topEdge(x) + 2, gold, 1.4);
  curve(doc, 0, W, (x) => topEdge(x) + 8, yellow, 0.6);

  // Bottom sweeping bands
  const botEdge = (x: number) => H - 16 - 10 * Math.sin((x / W) * Math.PI * 1.1 + 0.4);
  band(doc, 0, W, (x) => botEdge(x) - 5, H, lightBlue);
  band(doc, 0, W, (x) => botEdge(x) - 2, H, blue);
  band(doc, 0, W, botEdge, H, deep);
  curve(doc, 0, W, (x) => botEdge(x) - 2, gold, 1.4);

  // Gold inner border
  doc.setDrawColor(...gold); doc.setLineWidth(0.8);
  doc.rect(5, 5, W - 10, H - 10, "S");

  // Logo badge top-left
  doc.setFillColor(...paper); doc.setDrawColor(...yellow); doc.setLineWidth(1);
  doc.circle(28, 25, 16, "FD");
  if (logo) doc.addImage(logo, "PNG", 17, 15.5, 22, 18.8);
  doc.setTextColor(...paper); doc.setFont("helvetica", "bold"); doc.setFontSize(8);
  doc.text("A-TECH COMPUTER TRAINING", 48, 16);
  doc.setFont("helvetica", "normal"); doc.setFontSize(6.5);
  doc.text("INTEGRATED TECHNOLOGY & DATA ANALYSIS", 48, 21);

  // Gold title
  doc.setTextColor(...yellow); doc.setFont("times", "bold"); doc.setFontSize(40);
  doc.text("CERTIFICATE", W / 2 + 22, 27, { align: "center" });
  doc.setTextColor(...paper); doc.setFont("helvetica", "bold"); doc.setFontSize(13);
  doc.text("O F   A C H I E V E M E N T", W / 2 + 22, 36, { align: "center" });

  // Gold training-completion seal (left) with ribbons
  const sx = 42, sy = 112;
  doc.setFillColor(...gold);
  doc.triangle(sx - 10, sy + 14, sx - 16, sy + 42, sx - 3, sy + 36, "F");
  doc.triangle(sx + 10, sy + 14, sx + 16, sy + 42, sx + 3, sy + 36, "F");
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2, b = a + Math.PI / 24;
    doc.triangle(sx + 22 * Math.cos(a - 0.14), sy + 22 * Math.sin(a - 0.14), sx + 22 * Math.cos(a + 0.14), sy + 22 * Math.sin(a + 0.14), sx + 26 * Math.cos(b - 0.065), sy + 26 * Math.sin(b - 0.065), "F");
  }
  doc.circle(sx, sy, 22.5, "F");
  doc.setFillColor(...yellow); doc.circle(sx, sy, 19, "F");
  doc.setDrawColor(...deep); doc.setLineWidth(0.5); doc.circle(sx, sy, 17, "S"); doc.circle(sx, sy, 12.5, "S");
  if (logo) doc.addImage(logo, "PNG", sx - 6.5, sy - 9.5, 13, 11);
  doc.setTextColor(...deep); doc.setFont("helvetica", "bold"); doc.setFontSize(9);
  doc.text("A-TECH", sx, sy + 6, { align: "center" });
  doc.setFontSize(5);
  doc.text("TRAINING COMPLETION", sx, sy + 15.3, { align: "center" });

  // Body
  const cx = 172;
  doc.setTextColor(...deep); doc.setFont("helvetica", "bold"); doc.setFontSize(11);
  doc.text("THIS CERTIFICATE IS PROUDLY PRESENTED FOR ACHIEVEMENT TO", cx, 68, { align: "center" });
  doc.setFont("times", "bolditalic");
  let size = 34; doc.setFontSize(size);
  while (doc.getTextWidth(values.fullName) > 190 && size > 18) doc.setFontSize(--size);
  doc.setTextColor(...blue);
  doc.text(values.fullName, cx, 88, { align: "center" });
  doc.setDrawColor(...gold); doc.setLineWidth(0.8); doc.line(cx - 92, 93, cx + 92, 93);
  doc.setTextColor(...deep); doc.setFont("helvetica", "normal"); doc.setFontSize(10);
  doc.text("for successfully completing the A-TECH training programme in", cx, 103, { align: "center" });
  doc.setFont("helvetica", "bold"); doc.setFontSize(14);
  const courseLines = doc.splitTextToSize(values.courseName.toUpperCase(), 180) as string[];
  doc.text(courseLines, cx, 112, { align: "center" });
  const cb = 112 + (courseLines.length - 1) * 6;
  doc.setFont("helvetica", "italic"); doc.setFontSize(9);
  doc.text(values.award || "Demonstrating commitment, dedication and excellence in the programme.", cx, cb + 9, { align: "center", maxWidth: 180 });
  const date = (v: string) => new Date(`${v}T00:00:00`).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
  doc.setFont("helvetica", "bold"); doc.setFontSize(9);
  doc.text(`CONDUCTED FROM ${date(values.startDate).toUpperCase()} TO ${date(values.endDate).toUpperCase()}`, cx, cb + 18, { align: "center" });
  doc.setFont("helvetica", "normal"); doc.setFontSize(8);
  doc.text(`Student ID: ${values.studentId || "—"}   ·   Duration: ${values.duration || "—"}`, cx, cb + 24, { align: "center", maxWidth: 180 });

  // Signatures and official round seal
  const sigY = 166;
  doc.setDrawColor(...deep); doc.setLineWidth(0.4);
  doc.line(92, sigY, 142, sigY); doc.line(202, sigY, 252, sigY);
  doc.setFont("helvetica", "bold"); doc.setFontSize(9);
  doc.text(values.director || "A-TECH", 117, sigY + 5, { align: "center", maxWidth: 52 });
  doc.text(values.headOfDepartment || "A-TECH", 227, sigY + 5, { align: "center", maxWidth: 52 });
  doc.setFont("helvetica", "normal"); doc.setFontSize(7.5); doc.setTextColor(...blue);
  doc.text("DIRECTOR", 117, sigY + 9.5, { align: "center" });
  doc.text("H.O.D.", 227, sigY + 9.5, { align: "center" });
  doc.setDrawColor(...blue); doc.setLineWidth(0.7);
  doc.circle(172, 160, 14, "S"); doc.setLineWidth(0.3); doc.circle(172, 160, 11.5, "S");
  if (logo) doc.addImage(logo, "PNG", 167, 154.5, 10, 8.5);
  doc.setFont("helvetica", "bold"); doc.setFontSize(5.5);
  doc.text("OFFICIAL SEAL", 172, 151, { align: "center" });
  doc.text("A-TECH", 172, 167.5, { align: "center" });

  // Footer on bottom band
  doc.setTextColor(...paper); doc.setFont("helvetica", "bold"); doc.setFontSize(8);
  doc.text(`CERTIFICATE NO: ${values.number}`, 14, H - 9);
  doc.text(`ISSUE DATE: ${date(values.issueDate).toUpperCase()}`, W - 14, H - 9, { align: "right" });
  doc.save(`ATECH_Certificate_${values.number.replaceAll("/", "-")}.pdf`);
}
