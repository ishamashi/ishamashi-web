import PDFDocument from "pdfkit";
import { createSectionCounter } from "./paper-outline";
import type { Paper } from "./papers";

/**
 * Menyusun PDF dari isi markdown paper.
 *
 * Ditulis dengan pdfkit, bukan headless browser, karena browser tidak tersedia
 * di lingkungan serverless. Konsekuensinya tidak ada CSS: tata letak di file
 * ini harus ditulis manual.
 *
 * Markdown yang dipakai paper sengaja terbatas (judul, paragraf, daftar,
 * tabel, blok kode), jadi penerjemahnya cukup sederhana dan tidak perlu
 * pustaka tambahan.
 */

const INK = "#111111";
const MUTED = "#6B7280";
const LIGHT = "#9CA3AF";
const RULE = "#D4D4D8";
const CODE_BG = "#F4F4F5";

const MARGIN_X = 56;
const CONTENT_WIDTH = 595.28 - MARGIN_X * 2; // A4 dalam point

/**
 * Huruf bawaan PDF hanya mendukung WinAnsi. Karakter diagram (garis kotak dan
 * panah) tidak termasuk, dan kalau dipaksa tetap akan tampil sebagai kotak
 * kosong. Diganti padanan ASCII supaya diagram tetap terbaca.
 */
function sanitize(text: string): string {
  return text
    .replace(/[├└┌┐┘┬┴┼]/g, "+")
    .replace(/─/g, "-")
    .replace(/│/g, "|")
    .replace(/►/g, ">")
    .replace(/◄/g, "<")
    .replace(/→/g, "->")
    .replace(/←/g, "<-")
    .replace(/↑/g, "^")
    .replace(/↓/g, "v");
}

type InlineSegment = { text: string; bold: boolean; mono: boolean };

function parseInline(raw: string): InlineSegment[] {
  const clean = sanitize(raw);
  const parts = clean.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter((part) => part !== "");
  return parts.map((part) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return { text: part.slice(2, -2), bold: true, mono: false };
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return { text: part.slice(1, -1), bold: false, mono: true };
    }
    return { text: part, bold: false, mono: false };
  });
}

function plainText(raw: string): string {
  return parseInline(raw)
    .map((part) => part.text)
    .join("");
}

export async function renderPaperPdf(paper: Paper): Promise<Buffer> {
  const { metadata, content } = paper;

  const doc = new PDFDocument({
    size: "A4",
    margins: { top: 56, bottom: 64, left: MARGIN_X, right: MARGIN_X },
    bufferPages: true,
    info: {
      Title: metadata.title,
      Author: "Icho Ishamashi",
      Subject: metadata.summary,
      Keywords: (metadata.keywords ?? []).join(", "),
      Creator: "ishamashi.com",
    },
  });

  const chunks: Buffer[] = [];
  doc.on("data", (chunk: Buffer) => chunks.push(chunk));
  const finished = new Promise<Buffer>((resolve) => {
    doc.on("end", () => resolve(Buffer.concat(chunks)));
  });

  const writeInline = (raw: string, options: { size?: number; color?: string; lineGap?: number } = {}) => {
    const segments = parseInline(raw);
    const size = options.size ?? 10.5;
    const color = options.color ?? INK;

    // pdfkit tidak menerima koordinat x lewat options; posisi awal diambil dari
    // doc.x. Potongan lanjutan (continued) mengalir dari posisi terakhir, jadi
    // x hanya perlu diset sekali di awal paragraf.
    doc.x = MARGIN_X;

    segments.forEach((segment, index) => {
      const font = segment.mono ? "Courier" : segment.bold ? "Helvetica-Bold" : "Helvetica";
      doc.font(font).fontSize(segment.mono ? size - 1 : size).fillColor(color);
      doc.text(segment.text, {
        width: CONTENT_WIDTH,
        continued: index < segments.length - 1,
        lineGap: options.lineGap ?? 2.5,
      });
    });
  };

  // ---------- Kepala dokumen ----------
  doc
    .font("Helvetica-Bold")
    .fontSize(8.5)
    .fillColor(MUTED)
    .text(`PAPER  ·  ${sanitize(metadata.category).toUpperCase()}`, { characterSpacing: 1.2 });

  doc.moveDown(0.8);
  doc.font("Helvetica-Bold").fontSize(23).fillColor(INK).text(sanitize(metadata.title), {
    width: CONTENT_WIDTH,
    lineGap: 1,
  });

  doc.moveDown(0.5);
  doc.font("Helvetica").fontSize(12.5).fillColor(MUTED).text(sanitize(metadata.subtitle), {
    width: CONTENT_WIDTH,
  });

  doc.moveDown(0.6);
  doc
    .font("Helvetica")
    .fontSize(9)
    .fillColor(LIGHT)
    .text(`${metadata.publishedAt}  ·  ${sanitize(metadata.status)}  ·  Icho Ishamashi`);

  doc.moveDown(1);
  doc.moveTo(MARGIN_X, doc.y).lineTo(MARGIN_X + CONTENT_WIDTH, doc.y).lineWidth(1).strokeColor(RULE).stroke();
  doc.moveDown(1);

  // ---------- Abstrak ----------
  // Tinggi kotak diukur lebih dulu supaya latarnya bisa digambar sebelum
  // teksnya, bukan menimpa teks yang sudah ditulis.
  const abstractText = sanitize(metadata.abstract);
  const abstractInnerWidth = CONTENT_WIDTH - 24;
  doc.font("Helvetica").fontSize(10);
  const abstractTextHeight = doc.heightOfString(abstractText, {
    width: abstractInnerWidth,
    lineGap: 3,
  });
  const abstractHeight = abstractTextHeight + 40;
  const abstractTop = doc.y;

  doc
    .save()
    .rect(MARGIN_X, abstractTop, CONTENT_WIDTH, abstractHeight)
    .fillAndStroke("#FAFAFA", RULE)
    .restore();

  doc
    .font("Helvetica-Bold")
    .fontSize(7.5)
    .fillColor(LIGHT)
    .text("ABSTRAK", MARGIN_X + 12, abstractTop + 11, { characterSpacing: 1.2 });
  doc
    .font("Helvetica")
    .fontSize(10)
    .fillColor("#3F3F46")
    .text(abstractText, MARGIN_X + 12, abstractTop + 25, {
      width: abstractInnerWidth,
      lineGap: 3,
    });

  doc.y = abstractTop + abstractHeight + 16;
  doc.x = MARGIN_X;

  // ---------- Angka utama ----------
  if (metadata.stats && metadata.stats.length > 0) {
    const stats = metadata.stats.slice(0, 4);
    const columnWidth = CONTENT_WIDTH / stats.length;
    const top = doc.y;

    stats.forEach((stat, index) => {
      const x = MARGIN_X + columnWidth * index;
      doc.font("Helvetica-Bold").fontSize(15).fillColor(INK).text(sanitize(stat.value), x, top, {
        width: columnWidth - 8,
      });
      doc
        .font("Helvetica")
        .fontSize(7.5)
        .fillColor(MUTED)
        .text(sanitize(stat.label), x, top + 19, { width: columnWidth - 8 });
    });

    doc.y = top + 40;
    // doc.text() dengan koordinat absolut memindahkan doc.x ke kolom terakhir.
    // Tanpa reset, judul dan paragraf berikutnya ikut tergeser ke kanan.
    doc.x = MARGIN_X;
    doc.moveDown(0.8);
    doc.moveTo(MARGIN_X, doc.y).lineTo(MARGIN_X + CONTENT_WIDTH, doc.y).lineWidth(1).strokeColor(RULE).stroke();
    doc.moveDown(1.2);
  }

  // ---------- Isi ----------
  const lines = content.split("\n");
  const nextNumber = createSectionCounter();
  let index = 0;

  const ensureSpace = (needed: number) => {
    const bottom = doc.page.height - doc.page.margins.bottom;
    if (doc.y + needed > bottom) doc.addPage();
  };

  while (index < lines.length) {
    const line = lines[index];

    if (!line.trim()) {
      index += 1;
      continue;
    }

    // Komponen gambar dari MDX tidak bisa dirender di PDF. Padanannya
    // digambar sebagai teks supaya isinya tetap ada di dokumen cetak.
    const diagram =
      line.trim() === "<SensorArchitecture />"
        ? [
            "Jalur visual : Kamera CCTV -> Raspberry Pi 5 -> Modul AI (26 TOPS) -> Agregat",
            "Jalur radio  : Modul ESP   -> Raspberry Pi 5 ----------------------> Agregat",
            "Pengiriman   : Agregat -> Modem -> Server",
          ].join("\n")
        : line.trim() === "<TimelineFigure />"
          ? [
              "Perancangan, riset, dan perakitan : 2 bulan  [=====             ]",
              "Trial and error di lapangan        : 4 bulan  [==============    ]",
              "Total sampai stabil                : 6 bulan",
            ].join("\n")
          : null;

    if (diagram) {
      doc.font("Courier").fontSize(8.5);
      const height = doc.heightOfString(diagram, { width: CONTENT_WIDTH - 20, lineGap: 1 }) + 16;
      ensureSpace(height + 8);

      const top = doc.y;
      doc.save().rect(MARGIN_X, top, CONTENT_WIDTH, height).fill(CODE_BG).restore();
      doc
        .fillColor("#27272A")
        .font("Courier")
        .fontSize(8.5)
        .text(diagram, MARGIN_X + 10, top + 8, { width: CONTENT_WIDTH - 20, lineGap: 1 });
      doc.y = top + height + 12;
      doc.x = MARGIN_X;
      index += 1;
      continue;
    }

    // Blok kode
    if (line.trimStart().startsWith("```")) {
      index += 1;
      const buffer: string[] = [];
      while (index < lines.length && !lines[index].trimStart().startsWith("```")) {
        buffer.push(lines[index]);
        index += 1;
      }
      index += 1;

      const text = buffer.map(sanitize).join("\n");
      doc.font("Courier").fontSize(8.5);
      const height = doc.heightOfString(text, { width: CONTENT_WIDTH - 20, lineGap: 1 }) + 16;
      ensureSpace(height + 8);

      const top = doc.y;
      doc.save().rect(MARGIN_X, top, CONTENT_WIDTH, height).fill(CODE_BG).restore();
      doc
        .fillColor("#27272A")
        .font("Courier")
        .fontSize(8.5)
        .text(text, MARGIN_X + 10, top + 8, { width: CONTENT_WIDTH - 20, lineGap: 1 });
      doc.y = top + height + 12;
      doc.x = MARGIN_X;
      continue;
    }

    // Judul bagian
    const heading = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (heading) {
      const isSection = heading[1].length === 2;
      doc.moveDown(isSection ? 1.1 : 0.7);
      // Sisakan ruang untuk judul beserta beberapa baris isinya, supaya judul
      // tidak tertinggal sendirian di dasar halaman.
      ensureSpace(isSection ? 130 : 96);

      const number = nextNumber(isSection ? 2 : 3);
      doc.x = MARGIN_X;
      doc
        .font("Helvetica-Bold")
        .fontSize(isSection ? 14 : 11)
        .fillColor(INK)
        .text(`${number}. ${sanitize(heading[2].replace(/[*_`]/g, ""))}`, {
          width: CONTENT_WIDTH,
          lineGap: 1.5,
        });

      doc.moveDown(isSection ? 0.5 : 0.4);
      index += 1;
      continue;
    }

    // Tabel
    if (line.trimStart().startsWith("|")) {
      const rows: string[][] = [];
      while (index < lines.length && lines[index].trimStart().startsWith("|")) {
        const cells = lines[index]
          .trim()
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map((cell) => cell.trim());
        const isDivider = cells.every((cell) => /^:?-{2,}:?$/.test(cell));
        if (!isDivider) rows.push(cells);
        index += 1;
      }

      if (rows.length > 0) {
        const columnCount = Math.max(...rows.map((row) => row.length));
        const ratios =
          columnCount === 2
            ? [0.38, 0.62]
            : columnCount === 3
              ? [0.24, 0.38, 0.38]
              : Array(columnCount).fill(1 / columnCount);
        const widths = ratios.map((ratio) => CONTENT_WIDTH * ratio);

        // Tabel hasil memakai baris kepala kosong ("| | |"), jadi kepala hanya
        // digambar kalau benar-benar berisi.
        const headerIsEmpty = rows[0].every((cell) => cell === "");
        const header = headerIsEmpty ? null : rows[0];
        const body = rows.slice(1);

        const padding = 6;
        const measure = (cells: string[]) =>
          Math.max(
            ...cells.map((cell, columnIndex) => {
              doc.font("Helvetica").fontSize(9);
              return doc.heightOfString(plainText(cell), {
                width: (widths[columnIndex] ?? widths[widths.length - 1]) - padding * 2,
                lineGap: 1.5,
              });
            })
          ) + padding * 2;

        const drawRow = (cells: string[], isHeader: boolean) => {
          const height = measure(cells);
          const bottom = doc.page.height - doc.page.margins.bottom;
          if (doc.y + height > bottom) {
            doc.addPage();
          }

          const y = doc.y;
          let x = MARGIN_X;

          cells.forEach((cell, columnIndex) => {
            const width = widths[columnIndex] ?? widths[widths.length - 1];
            doc
              .font(isHeader ? "Helvetica-Bold" : "Helvetica")
              .fontSize(9)
              .fillColor(isHeader ? INK : "#3F3F46")
              .text(plainText(cell), x + padding, y + padding, {
                width: width - padding * 2,
                lineGap: 1.5,
              });
            x += width;
          });

          doc
            .moveTo(MARGIN_X, y + height)
            .lineTo(MARGIN_X + CONTENT_WIDTH, y + height)
            .lineWidth(0.5)
            .strokeColor(RULE)
            .stroke();

          doc.y = y + height;
          doc.x = MARGIN_X;
        };

        // Tabel yang terpotong di tengah sulit dibaca. Kalau seluruh tabel
        // muat dalam satu halaman, pindah halaman dulu sebelum menggambarnya.
        const totalHeight = [header, ...body]
          .filter((row): row is string[] => row !== null)
          .reduce((sum, cells) => sum + measure(cells), 0);
        const bottom = doc.page.height - doc.page.margins.bottom;
        const pageHeight = bottom - doc.page.margins.top;
        if (doc.y + totalHeight > bottom && totalHeight < pageHeight) {
          doc.addPage();
        }

        if (header) drawRow(header, true);
        body.forEach((cells) => drawRow(cells, false));

        doc.moveDown(0.9);
        continue;
      }
    }

    // Daftar butir
    const bullet = /^[-*]\s+(.+)$/.exec(line);
    if (bullet) {
      ensureSpace(30);
      doc.font("Helvetica").fontSize(10.5).fillColor(INK);
      const top = doc.y;
      doc.text("-", MARGIN_X + 2, top, { width: 10, lineGap: 2.5 });
      doc
        .font("Helvetica")
        .fontSize(10.5)
        .fillColor(INK)
        .text(plainText(bullet[1]), MARGIN_X + 16, top, { width: CONTENT_WIDTH - 16, lineGap: 2.5 });
      doc.x = MARGIN_X;
      // Beri jarak hanya setelah butir terakhir, supaya daftar tidak menempel
      // ke paragraf berikutnya.
      const isLastBullet = !/^[-*]\s+/.test(lines[index + 1] ?? "");
      doc.moveDown(isLastBullet ? 0.7 : 0.25);
      index += 1;
      continue;
    }

    // Kutipan tarik
    if (line.trimStart().startsWith("> ")) {
      const quoted: string[] = [];
      while (index < lines.length && lines[index].trimStart().startsWith("> ")) {
        quoted.push(lines[index].trimStart().slice(2));
        index += 1;
      }

      const quoteText = sanitize(quoted.join(" "));
      doc.font("Helvetica-Bold").fontSize(12.5);
      const quoteHeight = doc.heightOfString(quoteText, { width: CONTENT_WIDTH - 24, lineGap: 3 });
      ensureSpace(quoteHeight + 16);

      const quoteTop = doc.y;
      doc.save().rect(MARGIN_X, quoteTop, 2, quoteHeight).fill("#2563EB").restore();
      doc
        .font("Helvetica-Bold")
        .fontSize(12.5)
        .fillColor(INK)
        .text(quoteText, MARGIN_X + 18, quoteTop, { width: CONTENT_WIDTH - 24, lineGap: 3 });

      doc.y = quoteTop + quoteHeight + 20;
      doc.x = MARGIN_X;
      continue;
    }

    // Paragraf
    ensureSpace(40);
    writeInline(line);
    doc.x = MARGIN_X;
    doc.moveDown(0.75);
    index += 1;
  }

  // ---------- Kaki halaman ----------
  const range = doc.bufferedPageRange();
  for (let pageIndex = 0; pageIndex < range.count; pageIndex += 1) {
    doc.switchToPage(range.start + pageIndex);
    doc.page.margins.bottom = 0;

    doc
      .moveTo(MARGIN_X, 806)
      .lineTo(MARGIN_X + CONTENT_WIDTH, 806)
      .lineWidth(0.5)
      .strokeColor(RULE)
      .stroke();

    doc.font("Helvetica").fontSize(8).fillColor(LIGHT).text("Icho Ishamashi  ·  ishamashi.com", MARGIN_X, 814, {
      width: CONTENT_WIDTH / 2,
      align: "left",
      lineBreak: false,
    });
    doc
      .font("Helvetica")
      .fontSize(8)
      .fillColor(LIGHT)
      .text(`${pageIndex + 1} / ${range.count}`, MARGIN_X + CONTENT_WIDTH / 2, 814, {
        width: CONTENT_WIDTH / 2,
        align: "right",
        lineBreak: false,
      });
  }

  doc.end();
  return finished;
}
