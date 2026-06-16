import { jsPDF } from "jspdf";
import { GeneratedDocuments, EventBrief } from "../types";

/**
 * Strips HTML tags and decodes common entities for plain-text rendering when fallback is needed
 */
export function stripHtmlTags(html: string): string {
  if (!html) return "";
  
  // Replace block tags & linebreaks with newlines
  let text = html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<\/div>/gi, "\n")
    .replace(/<\/li>/gi, "\n");

  // Strip all other HTML tags
  text = text.replace(/<[^>]+>/g, "");

  // Decode common HTML entities
  text = text
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");

  // Clean consecutive newlines
  text = text.replace(/\n{3,}/g, "\n\n");

  return text.trim();
}

/**
 * Clean Word Export using structured HTML streaming styled formally
 */
export function exportToWord(
  brief: EventBrief,
  docType: string,
  htmlContent: string,
  fileName: string
) {
  const css = `
    <style>
      @page {
        size: A4;
        margin: 1in;
      }
      body {
        font-family: 'Times New Roman', Times, serif;
        line-height: 1.5;
        color: #000000;
        background-color: #ffffff;
      }
      .brand-header {
        border-bottom: 2px solid #000000;
        padding-bottom: 12pt;
        margin-bottom: 24pt;
      }
      .brand-title {
        color: #000000;
        font-family: 'Times New Roman', Times, serif;
        font-size: 22pt;
        font-weight: bold;
        margin: 0;
      }
      .brand-subtitle {
        color: #555555;
        font-size: 9pt;
        margin: 4pt 0 0 0;
        text-transform: uppercase;
        letter-spacing: 1px;
      }
      .meta-table {
        width: 100%;
        margin-bottom: 20pt;
        border: none;
      }
      .meta-table td {
        border: none;
        padding: 3pt 6pt;
        font-size: 10pt;
        color: #000000;
      }
      .meta-label {
        font-weight: bold;
        color: #000000;
        width: 120pt;
      }
      h1 {
        color: #000000;
        font-family: 'Times New Roman', Times, serif;
        font-size: 16pt;
        margin-top: 20pt;
        margin-bottom: 10pt;
        border-bottom: 1px solid #000000;
        padding-bottom: 3pt;
        text-transform: uppercase;
      }
      h2 {
        color: #000000;
        font-family: 'Times New Roman', Times, serif;
        font-size: 13pt;
        margin-top: 16pt;
        margin-bottom: 8pt;
        text-transform: uppercase;
      }
      h3 {
        color: #000000;
        font-family: 'Times New Roman', Times, serif;
        font-size: 11pt;
        margin-top: 12pt;
        margin-bottom: 6pt;
      }
      p, li {
        font-size: 11pt;
        margin-bottom: 6pt;
        text-align: justify;
      }
      ul, ol {
        margin-bottom: 10pt;
        padding-left: 20pt;
      }
      table {
        border-collapse: collapse;
        width: 100%;
        margin: 14pt 0;
      }
      th, td {
        border: 1px solid #000000;
        padding: 6pt 8pt;
        text-align: left;
        font-size: 10pt;
      }
      th {
        background-color: #f2f2f2;
        font-weight: bold;
        color: #000000;
        border-bottom: 2px solid #000000;
      }
      .highlight-box {
        background-color: #f9f9f9;
        border-left: 3px solid #000000;
        padding: 10pt;
        margin: 12pt 0;
      }
      .highlight-title {
        font-weight: bold;
        color: #000000;
        margin-bottom: 3pt;
      }
      .footer {
        text-align: center;
        font-size: 8pt;
        color: #555555;
        margin-top: 40pt;
        border-top: 1px solid #cccccc;
        padding-top: 10pt;
      }
    </style>
  `;

  const metaHtml = `
    <table class="meta-table">
      <tr>
        <td class="meta-label">Nama Kegiatan</td>
        <td>: ${brief.eventName}</td>
      </tr>
      <tr>
        <td class="meta-label">Kategori Acara</td>
        <td>: ${brief.eventType}</td>
      </tr>
      <tr>
        <td class="meta-label">Tanggal Pelaksanaan</td>
        <td>: ${brief.eventDate || "Belum ditentukan"}</td>
      </tr>
      <tr>
        <td class="meta-label">Tempat / Lokasi</td>
        <td>: ${brief.eventLocation}</td>
      </tr>
      <tr>
        <td class="meta-label">Penyusun (Peran)</td>
        <td>: ${brief.userRole}</td>
      </tr>
    </table>
  `;

  const isFormal = docType.includes("Proposal") || docType.includes("LPJ");

  let headerHtml = "";
  if (isFormal) {
    headerHtml = `
      <div class="kop-surat" style="text-align: center; border-bottom: 4px double #000000; padding-bottom: 8pt; margin-bottom: 24pt;">
        <p style="font-size: 11pt; font-weight: bold; margin: 0 0 2pt 0; text-transform: uppercase; font-family: 'Times New Roman', Times, serif;">PANITIA PELAKSANA KEGIATAN KAMPUS</p>
        <p style="font-size: 14pt; font-weight: bold; margin: 0 0 2pt 0; text-transform: uppercase; font-family: 'Times New Roman', Times, serif;">${brief.eventName.toUpperCase()}</p>
        <p style="font-size: 9pt; color: #555555; margin: 0; font-family: 'Times New Roman', Times, serif;">Sekretariat: Gedung Student Center Kampus, Jalan Pendidikan No. 1</p>
      </div>
    `;
  } else {
    headerHtml = `
      <div class="brand-header">
        <p class="brand-subtitle">SEKREAI - DRAF DOKUMEN KEGIATAN ORMAWA</p>
        <h1 class="brand-title">${docType}</h1>
      </div>
    `;
  }

  const documentHtml = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <meta charset="utf-8">
        <title>SekreAI - ${docType}</title>
        ${css}
      </head>
      <body>
        ${headerHtml}

        ${!isFormal ? metaHtml + '<hr style="border: 0; border-top: 1px solid #e6e6e6; margin-bottom: 20pt;" />' : ''}

        <div class="doc-body">
          ${htmlContent}
        </div>

        ${!isFormal ? `
        <div class="footer">
          <p>Dokumen ini disusun menggunakan kecerdasan buatan SekreAI oleh ${brief.userRole} untuk ${brief.eventName}.</p>
          <p>© 2026 SekreAI. Dibuat dengan format teruji secara struktural.</p>
        </div>` : ''}
      </body>
    </html>
  `;

  const blob = new Blob(["\ufeff" + documentHtml], {
    type: "application/msword;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName.endsWith(".doc") ? fileName : `${fileName}.doc`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// PDF Helper Interfaces
interface PDFContext {
  cursorY: number;
  pageHeight: number;
  pageWidth: number;
  marginX: number;
  textColor: [number, number, number];
  checkPageBreak: (neededHeight: number) => void;
}

interface WordToken {
  text: string;
  bold: boolean;
  italic: boolean;
}

interface TextSegment {
  text: string;
  bold: boolean;
  italic: boolean;
}

/**
 * Extracts formatting segments from a DOM node (bold/italic)
 */
function extractSegments(node: Node, bold = false, italic = false): TextSegment[] {
  const segments: TextSegment[] = [];
  for (let i = 0; i < node.childNodes.length; i++) {
    const child = node.childNodes[i];
    if (child.nodeType === 3) { // Node.TEXT_NODE
      segments.push({ text: child.nodeValue || "", bold, italic });
    } else if (child.nodeType === 1) { // Node.ELEMENT_NODE
      const el = child as Element;
      const tagName = el.tagName.toLowerCase();
      const isBold = bold || tagName === "strong" || tagName === "b";
      const isItalic = italic || tagName === "em" || tagName === "i";
      segments.push(...extractSegments(el, isBold, isItalic));
    }
  }
  return segments;
}

/**
 * Renders a block node (e.g. paragraph, heading) onto the jsPDF document word-by-word with wrapping
 */
function renderStyledBlock(
  doc: jsPDF,
  element: Element,
  indent: number,
  fontSize: number,
  lineHeight: number,
  context: PDFContext,
  forceBold = false
) {
  const segments = extractSegments(element, forceBold, false);
  const words: WordToken[] = [];
  
  for (const seg of segments) {
    const subSegments = seg.text.split("\n");
    for (let sIdx = 0; sIdx < subSegments.length; sIdx++) {
      if (sIdx > 0) {
        words.push({ text: "\n", bold: seg.bold, italic: seg.italic });
      }
      const rawWords = subSegments[sIdx].split(/(\s+)/);
      for (const rw of rawWords) {
        if (rw) {
          words.push({ text: rw, bold: seg.bold, italic: seg.italic });
        }
      }
    }
  }

  const maxWidth = context.pageWidth - context.marginX * 2 - indent;
  const lines: WordToken[][] = [[]];
  let currentLineWidth = 0;

  for (const word of words) {
    if (word.text === "\n") {
      lines.push([]);
      currentLineWidth = 0;
      continue;
    }

    let fontStyle = "normal";
    if (word.bold && word.italic) fontStyle = "bolditalic";
    else if (word.bold) fontStyle = "bold";
    else if (word.italic) fontStyle = "italic";

    doc.setFont("Times", fontStyle);
    doc.setFontSize(fontSize);
    const wordWidth = doc.getTextWidth(word.text);

    if (currentLineWidth + wordWidth > maxWidth && currentLineWidth > 0) {
      const cleanWordText = word.text.startsWith(" ") ? word.text.trimStart() : word.text;
      if (cleanWordText !== "") {
        doc.setFont("Times", fontStyle);
        const cleanWordWidth = doc.getTextWidth(cleanWordText);
        lines.push([{ ...word, text: cleanWordText }]);
        currentLineWidth = cleanWordWidth;
      } else {
        lines.push([]);
        currentLineWidth = 0;
      }
    } else {
      lines[lines.length - 1].push(word);
      currentLineWidth += wordWidth;
    }
  }

  // Draw lines
  for (const line of lines) {
    if (line.length === 0) {
      context.checkPageBreak(lineHeight);
      context.cursorY += lineHeight;
      continue;
    }
    
    context.checkPageBreak(lineHeight);
    let currentX = context.marginX + indent;
    
    for (const word of line) {
      let fontStyle = "normal";
      if (word.bold && word.italic) fontStyle = "bolditalic";
      else if (word.bold) fontStyle = "bold";
      else if (word.italic) fontStyle = "italic";

      doc.setFont("Times", fontStyle);
      doc.setFontSize(fontSize);
      doc.setTextColor(context.textColor[0], context.textColor[1], context.textColor[2]);
      doc.text(word.text, currentX, context.cursorY);
      currentX += doc.getTextWidth(word.text);
    }
    context.cursorY += lineHeight;
  }
}

/**
 * Parses HTML string using DOMParser and draws it structured on PDF
 */
export function drawHtmlText(
  doc: jsPDF,
  htmlString: string,
  context: PDFContext,
  baseFontSize = 10
) {
  const parser = new DOMParser();
  const htmlDoc = parser.parseFromString(htmlString, "text/html");
  const body = htmlDoc.body;

  const renderNode = (node: Node, indent = 0) => {
    if (node.nodeType === 1) { // Node.ELEMENT_NODE
      const el = node as Element;
      const tagName = el.tagName.toLowerCase();

      if (tagName === "p") {
        context.checkPageBreak(5.2);
        context.cursorY += 1.5;
        renderStyledBlock(doc, el, indent, baseFontSize, 5.2, context);
        context.cursorY += 1.5;
      } else if (tagName === "h1") {
        context.checkPageBreak(8);
        context.cursorY += 3;
        renderStyledBlock(doc, el, indent, 13, 6.0, context, true);
        context.cursorY += 2;
      } else if (tagName === "h2") {
        context.checkPageBreak(7);
        context.cursorY += 3;
        renderStyledBlock(doc, el, indent, 12, 5.5, context, true);
        context.cursorY += 2;
      } else if (tagName === "h3") {
        context.checkPageBreak(6);
        context.cursorY += 2;
        renderStyledBlock(doc, el, indent, 11, 5.2, context, true);
        context.cursorY += 1.5;
      } else if (tagName === "h4" || tagName === "h5" || tagName === "h6") {
        context.checkPageBreak(6);
        context.cursorY += 2;
        renderStyledBlock(doc, el, indent, 10, 5.0, context, true);
        context.cursorY += 1.5;
      } else if (tagName === "ul" || tagName === "ol") {
        for (let i = 0; i < el.childNodes.length; i++) {
          renderNode(el.childNodes[i], indent);
        }
      } else if (tagName === "li") {
        context.checkPageBreak(5.2);
        context.cursorY += 1.0;
        
        let prefix = "•";
        if (el.parentElement?.tagName.toLowerCase() === "ol") {
          const siblings = Array.from(el.parentElement.children);
          const idx = siblings.indexOf(el);
          prefix = `${idx + 1}.`;
        }
        
        // Draw bullet/number prefix shifted in slightly
        doc.setFont("Times", "normal");
        doc.setFontSize(baseFontSize);
        doc.setTextColor(context.textColor[0], context.textColor[1], context.textColor[2]);
        doc.text(prefix, context.marginX + indent + 1.5, context.cursorY);
        
        // Render block with extra indent for text
        renderStyledBlock(doc, el, indent + 6, baseFontSize, 5.2, context);
        context.cursorY += 1.0;
      } else if (tagName === "br") {
        context.checkPageBreak(5.2);
        context.cursorY += 5.2;
      } else {
        // Fallback for other elements, just render children
        for (let i = 0; i < el.childNodes.length; i++) {
          renderNode(el.childNodes[i], indent);
        }
      }
    } else if (node.nodeType === 3) { // Node.TEXT_NODE
      const text = node.nodeValue?.trim();
      if (text) {
        context.checkPageBreak(5.2);
        doc.setFont("Times", "normal");
        doc.setFontSize(baseFontSize);
        doc.setTextColor(context.textColor[0], context.textColor[1], context.textColor[2]);
        const splitLines = doc.splitTextToSize(text, context.pageWidth - context.marginX * 2 - indent);
        for (const line of splitLines) {
          context.checkPageBreak(5.2);
          doc.text(line, context.marginX + indent, context.cursorY);
          context.cursorY += 5.2;
        }
      }
    }
  };

  for (let i = 0; i < body.childNodes.length; i++) {
    renderNode(body.childNodes[i], 0);
  }
}

/**
 * Multi-page Elegant PDF Export helper using formal Times typography and double dividing Kop Surat lines
 */
export function exportToPDF(
  brief: EventBrief,
  docType: string,
  generatedDocs: GeneratedDocuments,
  selectedTab: string
) {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageHeight = doc.internal.pageSize.getHeight();
  const pageWidth = doc.internal.pageSize.getWidth();
  const marginX = 20; // Standard 2cm margins
  let cursorY = 25;

  // Colors are black and white (grayscale) for formal documents
  const primaryColor = [0, 0, 0];
  const textColor = [0, 0, 0];

  const checkPageBreak = (neededHeight: number) => {
    if (cursorY + neededHeight > pageHeight - 20) {
      doc.addPage();
      cursorY = 25;
    }
  };

  const context: PDFContext = {
    cursorY,
    pageHeight,
    pageWidth,
    marginX,
    textColor: textColor as [number, number, number],
    checkPageBreak: (neededHeight: number) => {
      if (context.cursorY + neededHeight > pageHeight - 20) {
        doc.addPage();
        context.cursorY = 25;
      }
    }
  };

  // Centered Kop Surat (Letterhead)
  const drawKopSurat = () => {
    doc.setFont("Times", "bold");
    doc.setFontSize(11);
    doc.setTextColor(0, 0, 0);
    doc.text("PANITIA PELAKSANA KEGIATAN KAMPUS", pageWidth / 2, context.cursorY, { align: "center" });
    context.cursorY += 5.5;

    // Wrap and draw event name in Kop Surat to avoid overflow
    doc.setFontSize(12);
    const eventNameLines = doc.splitTextToSize(brief.eventName.toUpperCase(), pageWidth - marginX * 2);
    eventNameLines.forEach((line: string) => {
      doc.text(line, pageWidth / 2, context.cursorY, { align: "center" });
      context.cursorY += 5.0;
    });

    doc.setFont("Times", "normal");
    doc.setFontSize(9);
    doc.setTextColor(80, 80, 80);
    doc.text("Sekretariat: Gedung Student Center Kampus, Jalan Pendidikan No. 1", pageWidth / 2, context.cursorY, { align: "center" });
    context.cursorY += 5.5;

    // Double dividing horizontal line
    doc.setDrawColor(0, 0, 0);
    doc.setLineWidth(0.8);
    doc.line(marginX, context.cursorY, pageWidth - marginX, context.cursorY);
    context.cursorY += 1.0;
    doc.setLineWidth(0.2);
    doc.line(marginX, context.cursorY, pageWidth - marginX, context.cursorY);
    context.cursorY += 8;
  };

  const drawParagraph = (title: string, bodyText: string, level = 1) => {
    context.checkPageBreak(15);
    doc.setFont("Times", "bold");
    if (level === 1) {
      doc.setFontSize(12);
      doc.setTextColor(0, 0, 0);
      doc.text(title, marginX, context.cursorY);
      context.cursorY += 2;
      doc.setDrawColor(0, 0, 0);
      doc.setLineWidth(0.5);
      doc.line(marginX, context.cursorY, pageWidth - marginX, context.cursorY);
      context.cursorY += 5;
    } else {
      doc.setFontSize(11);
      doc.setTextColor(50, 50, 50);
      doc.text(title, marginX, context.cursorY);
      context.cursorY += 4;
    }

    doc.setFont("Times", "normal");
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);

    const splitLines = doc.splitTextToSize(bodyText, pageWidth - marginX * 2);
    for (const line of splitLines) {
      context.checkPageBreak(5.2);
      doc.text(line, marginX, context.cursorY);
      context.cursorY += 5.2;
    }
    context.cursorY += 4;
  };

  const drawBulletList = (title: string, items: string[]) => {
    context.checkPageBreak(15);
    doc.setFont("Times", "bold");
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text(title, marginX, context.cursorY);
    context.cursorY += 2;
    doc.setDrawColor(0, 0, 0);
    doc.setLineWidth(0.5);
    doc.line(marginX, context.cursorY, pageWidth - marginX, context.cursorY);
    context.cursorY += 5;

    doc.setFont("Times", "normal");
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);

    items.forEach(item => {
      const textWidth = pageWidth - marginX * 2 - 6;
      const splitLines = doc.splitTextToSize(item, textWidth);
      splitLines.forEach((line: string, index: number) => {
        context.checkPageBreak(5.2);
        if (index === 0) {
          doc.text("•", marginX + 1.5, context.cursorY);
        }
        doc.text(line, marginX + 6, context.cursorY);
        context.cursorY += 5.2;
      });
    });
    context.cursorY += 4;
  };

  // Helper to draw structured metadata with bold labels and wrapped values
  const drawDetailLine = (bullet: string, label: string, value: string) => {
    context.checkPageBreak(6);
    const labelText = `${bullet} ${label}: `;
    doc.setFont("Times", "bold");
    doc.setFontSize(10);
    const labelWidth = doc.getTextWidth(labelText);
    
    const valueWidth = pageWidth - marginX * 2 - labelWidth;
    const splitValue = doc.splitTextToSize(value || "-", valueWidth);
    
    splitValue.forEach((line: string, index: number) => {
      context.checkPageBreak(5.2);
      if (index === 0) {
        doc.setFont("Times", "bold");
        doc.text(labelText, marginX, context.cursorY);
        doc.setFont("Times", "normal");
        doc.text(line, marginX + labelWidth, context.cursorY);
      } else {
        doc.setFont("Times", "normal");
        doc.text(line, marginX + labelWidth, context.cursorY);
      }
      context.cursorY += 5.2;
    });
  };

  // Draw signatures (Lembar Pengesahan)
  const drawLembarPengesahan = (sigObj: {
    signatureKetua?: string;
    signatureNimKetua?: string;
    signatureSekretaris?: string;
    signatureNimSekretaris?: string;
    signaturePembina?: string;
    signatureNipPembina?: string;
  }) => {
    // If we have less than 65mm space left, force a page break so it prints nicely
    if (context.cursorY + 65 > pageHeight - 20) {
      doc.addPage();
      context.cursorY = 25;
    }

    context.cursorY += 6;
    doc.setFont("Times", "bold");
    doc.setFontSize(11);
    doc.setTextColor(0, 0, 0);
    doc.text("LEMBAR PENGESAHAN", pageWidth / 2, context.cursorY, { align: "center" });
    context.cursorY += 8;

    const col1X = marginX + (pageWidth - 2 * marginX) / 4;
    const col2X = pageWidth - marginX - (pageWidth - 2 * marginX) / 4;

    doc.setFont("Times", "bold");
    doc.setFontSize(10);
    doc.text("Ketua Pelaksana,", col1X, context.cursorY, { align: "center" });
    doc.text("Sekretaris,", col2X, context.cursorY, { align: "center" });

    context.cursorY += 20; // Space for signature

    const nameKetua = sigObj.signatureKetua || "Andi Setiawan";
    const nameSekretaris = sigObj.signatureSekretaris || "Budi Utomo";
    const widthKetua = doc.getTextWidth(nameKetua);
    const widthSekretaris = doc.getTextWidth(nameSekretaris);

    doc.text(nameKetua, col1X, context.cursorY, { align: "center" });
    doc.text(nameSekretaris, col2X, context.cursorY, { align: "center" });

    // Underlines matching name width
    doc.setLineWidth(0.2);
    doc.line(col1X - widthKetua / 2, context.cursorY + 0.8, col1X + widthKetua / 2, context.cursorY + 0.8);
    doc.line(col2X - widthSekretaris / 2, context.cursorY + 0.8, col2X + widthSekretaris / 2, context.cursorY + 0.8);

    context.cursorY += 4.5;
    doc.setFont("Times", "normal");
    doc.setFontSize(9);
    doc.setTextColor(80, 80, 80);
    doc.text(`NIM. ${sigObj.signatureNimKetua || "230101001"}`, col1X, context.cursorY, { align: "center" });
    doc.text(`NIM. ${sigObj.signatureNimSekretaris || "230101002"}`, col2X, context.cursorY, { align: "center" });

    context.cursorY += 12;
    doc.setFont("Times", "bold");
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.text("Mengetahui/Menyetujui,", pageWidth / 2, context.cursorY, { align: "center" });
    context.cursorY += 4.5;
    doc.text("Pembina Organisasi Kemahasiswaan,", pageWidth / 2, context.cursorY, { align: "center" });

    context.cursorY += 20; // Space for signature

    const namePembina = sigObj.signaturePembina || "Dr. Ir. H. M. Zainal Arifin, M.T.";
    const widthPembina = doc.getTextWidth(namePembina);

    doc.text(namePembina, pageWidth / 2, context.cursorY, { align: "center" });
    doc.line(pageWidth / 2 - widthPembina / 2, context.cursorY + 0.8, pageWidth / 2 + widthPembina / 2, context.cursorY + 0.8);

    context.cursorY += 4.5;
    doc.setFont("Times", "normal");
    doc.setFontSize(9);
    doc.setTextColor(80, 80, 80);
    doc.text(`NIP. ${sigObj.signatureNipPembina || "197508122003121001"}`, pageWidth / 2, context.cursorY, { align: "center" });
  };

  /** Render conditional pages based on user selected document tab */
  if (selectedTab === "ringkasan") {
    // Document Title
    doc.setFont("Times", "bold");
    doc.setFontSize(16);
    doc.setTextColor(0, 0, 0);
    doc.text("RINGKASAN EKSEKUTIF KEGIATAN", marginX, context.cursorY);
    context.cursorY += 8;

    // Meta Box
    doc.setFillColor(250, 250, 250);
    doc.setDrawColor(200, 200, 200);
    doc.setLineWidth(0.2);
    doc.rect(marginX, context.cursorY, pageWidth - marginX * 2, 28, "FD");

    doc.setFont("Times", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(0, 0, 0);
    doc.text("METADATA EVENT:", marginX + 4, context.cursorY + 5.5);

    doc.setFont("Times", "normal");
    doc.setFontSize(9);
    doc.text(`• Tanggal: ${brief.eventDate || "Belum ditentukan"}`, marginX + 4, context.cursorY + 11);
    doc.text(`• Durasi: ${brief.eventDuration}`, marginX + 4, context.cursorY + 16.5);
    doc.text(`• Lokasi: ${brief.eventLocation}`, marginX + 4, context.cursorY + 22);

    doc.text(`• Jenis Acara: ${brief.eventType}`, marginX + 85, context.cursorY + 11);
    doc.text(`• Anggaran Estimasi: Rp ${Number(brief.budgetEstimate.replace(/[^\d]/g, "") || 0).toLocaleString('id-ID')}`, marginX + 85, context.cursorY + 16.5);
    doc.text(`• Estimasi Peserta: ${brief.participantEstimate} orang`, marginX + 85, context.cursorY + 22);
    context.cursorY += 36;

    drawParagraph("ULASAN RINGKASAN KEGIATAN", generatedDocs.summary);
  } 
  else if (selectedTab === "proposal" && generatedDocs.proposal) {
    const p = generatedDocs.proposal;
    
    // Draw Letterhead on Page 1
    drawKopSurat();

    // Document Title wrapped to avoid page overflows
    doc.setFont("Times", "bold");
    doc.setFontSize(13);
    const titleLines = doc.splitTextToSize(p.judul.toUpperCase(), pageWidth - marginX * 2);
    titleLines.forEach((line: string) => {
      context.checkPageBreak(6);
      doc.text(line, pageWidth / 2, context.cursorY, { align: "center" });
      context.cursorY += 5.5;
    });
    context.cursorY += 6;

    // Latar Belakang
    doc.setFont("Times", "bold");
    doc.setFontSize(11);
    doc.text("I. LATAR BELAKANG", marginX, context.cursorY);
    context.cursorY += 4;
    drawHtmlText(doc, p.latarBelakang, context, 10);
    context.cursorY += 4;

    // Tema & Nama Kegiatan
    context.checkPageBreak(25);
    doc.setFont("Times", "bold");
    doc.setFontSize(11);
    doc.text("II. TEMA & NAMA KEGIATAN", marginX, context.cursorY);
    context.cursorY += 5;
    
    drawDetailLine("•", "Nama Kegiatan", p.namaKegiatan);
    drawDetailLine("•", "Tema Utama", p.temaKegiatan || "-");
    context.cursorY += 6;

    // Tujuan Kegiatan
    drawBulletList("III. TUJUAN KEGIATAN", p.tujuanKegiatan || []);

    // Spesifikasi Pelaksanaan
    context.checkPageBreak(30);
    doc.setFont("Times", "bold");
    doc.setFontSize(11);
    doc.text("IV. SPESIFIKASI PELAKSANAAN", marginX, context.cursorY);
    context.cursorY += 5;
    
    drawDetailLine("•", "Sasaran Peserta", p.sasaranPeserta);
    drawDetailLine("•", "Karakteristik & Bentuk Kegiatan", p.bentukKegiatan);
    drawDetailLine("•", "Waktu & Tempat Pelaksanaan", p.waktuTempat);
    context.cursorY += 6;

    // Rundown
    drawBulletList("V. RUNDOWN JALANNYA ACARA", p.susunanAcaraSingkat || []);

    // Penutup
    context.checkPageBreak(20);
    doc.setFont("Times", "bold");
    doc.setFontSize(11);
    doc.text("VI. PENUTUP SECARA FORMAL", marginX, context.cursorY);
    context.cursorY += 4;
    drawHtmlText(doc, p.penutup, context, 10);
    context.cursorY += 6;

    // Signatures
    drawLembarPengesahan(p);
  } 
  else if (selectedTab === "timeline" && generatedDocs.timeline) {
    context.checkPageBreak(12);
    doc.setFont("Times", "bold");
    doc.setFontSize(13);
    doc.text("TIMELINE / BAGAN KERJA PANITIA", marginX, context.cursorY);
    context.cursorY += 6;

    // Draw manual table with borders
    doc.setFillColor(240, 240, 240);
    doc.setDrawColor(0, 0, 0);
    doc.setLineWidth(0.3);
    doc.rect(marginX, context.cursorY, pageWidth - marginX * 2, 8, "FD");
    
    doc.setFontSize(8.5);
    doc.setTextColor(0, 0, 0);
    doc.text("Periode / Tanggal", marginX + 3, context.cursorY + 5.5);
    doc.text("Divisi Penanggung Jawab", marginX + 42, context.cursorY + 5.5);
    doc.text("Tugas & Agenda Kerja", marginX + 90, context.cursorY + 5.5);
    doc.text("Prioritas", pageWidth - marginX - 4, context.cursorY + 5.5, { align: "right" });
    
    // Header vertical borders
    doc.line(marginX + 38, context.cursorY, marginX + 38, context.cursorY + 8);
    doc.line(marginX + 86, context.cursorY, marginX + 86, context.cursorY + 8);
    doc.line(pageWidth - marginX - 22, context.cursorY, pageWidth - marginX - 22, context.cursorY + 8);
    
    context.cursorY += 8;

    generatedDocs.timeline.forEach((item, index) => {
      // Split the text to wrap nicely
      const textWrap = doc.splitTextToSize(item.task, 80);
      const rowHeight = Math.max(8, textWrap.length * 4.5 + 3);
      
      context.checkPageBreak(rowHeight);
      
      // Draw outer row box
      doc.setDrawColor(0, 0, 0);
      doc.rect(marginX, context.cursorY, pageWidth - marginX * 2, rowHeight, "D");

      // Draw vertical separators
      doc.line(marginX + 38, context.cursorY, marginX + 38, context.cursorY + rowHeight);
      doc.line(marginX + 86, context.cursorY, marginX + 86, context.cursorY + rowHeight);
      doc.line(pageWidth - marginX - 22, context.cursorY, pageWidth - marginX - 22, context.cursorY + rowHeight);

      // Render cells content
      doc.setFont("Times", "bold");
      doc.setFontSize(7.5);
      doc.text(item.period, marginX + 3, context.cursorY + 5.5);

      doc.setFont("Times", "bold");
      doc.text(item.division, marginX + 42, context.cursorY + 5.5);

      doc.setFont("Times", "normal");
      textWrap.forEach((line: string, lineIdx: number) => {
        doc.text(line, marginX + 90, context.cursorY + 5.0 + (lineIdx * 4.2));
      });

      doc.setFont("Times", "bold");
      doc.text(item.priority, pageWidth - marginX - 4, context.cursorY + 5.5, { align: "right" });

      context.cursorY += rowHeight;
    });
  } 
  else if (selectedTab === "jobdesk" && generatedDocs.jobdesk) {
    generatedDocs.jobdesk.forEach(item => {
      context.checkPageBreak(30);
      doc.setFont("Times", "bold");
      doc.setFontSize(12);
      doc.text(`DIVISI: ${item.divisionName.toUpperCase()}`, marginX, context.cursorY);
      context.cursorY += 5;

      doc.setFont("Times", "normal");
      doc.setFontSize(9.5);
      const respWrap = doc.splitTextToSize(`Tanggung Jawab: ${item.responsibility}`, pageWidth - marginX * 2);
      respWrap.forEach((line: string) => {
        doc.text(line, marginX, context.cursorY);
        context.cursorY += 4.5;
      });
      context.cursorY += 2.5;

      doc.setFont("Times", "bold");
      doc.text("Tugas Teknis Lapangan:", marginX, context.cursorY);
      context.cursorY += 4.5;

      doc.setFont("Times", "normal");
      item.tasks.forEach(task => {
        const tStr = typeof task === "string" ? task : task.text;
        const taskWrap = doc.splitTextToSize(`- ${tStr}`, pageWidth - marginX * 2 - 4);
        taskWrap.forEach((line: string) => {
          context.checkPageBreak(5);
          doc.text(line, marginX + 3, context.cursorY);
          context.cursorY += 4.5;
        });
      });
      context.cursorY += 4;
    });
  } 
  else if (selectedTab === "rab" && generatedDocs.rab) {
    const r = generatedDocs.rab;
    context.checkPageBreak(12);
    doc.setFont("Times", "bold");
    doc.setFontSize(13);
    doc.text("RANCANGAN ANGGARAN BELANJA (RAB)", marginX, context.cursorY);
    context.cursorY += 6;

    // Table Headers
    doc.setFillColor(240, 240, 240);
    doc.setDrawColor(0, 0, 0);
    doc.setLineWidth(0.3);
    doc.rect(marginX, context.cursorY, pageWidth - marginX * 2, 8, "FD");

    doc.setFontSize(8.5);
    doc.setTextColor(0, 0, 0);
    doc.text("No", marginX + 2, context.cursorY + 5.5);
    doc.text("Item Kebutuhan / Belanja", marginX + 10, context.cursorY + 5.5);
    doc.text("Kuantitas", marginX + 80, context.cursorY + 5.5);
    doc.text("Harga Satuan", marginX + 115, context.cursorY + 5.5);
    doc.text("Total Estimasi", pageWidth - marginX - 3, context.cursorY + 5.5, { align: "right" });

    // Table Header Separators
    doc.line(marginX + 8, context.cursorY, marginX + 8, context.cursorY + 8);
    doc.line(marginX + 76, context.cursorY, marginX + 76, context.cursorY + 8);
    doc.line(marginX + 112, context.cursorY, marginX + 112, context.cursorY + 8);
    doc.line(pageWidth - marginX - 35, context.cursorY, pageWidth - marginX - 35, context.cursorY + 8);

    context.cursorY += 8;

    r.items.forEach((item) => {
      const itemWrap = doc.splitTextToSize(item.item, 64);
      const rowHeight = Math.max(8, itemWrap.length * 4.2 + 3);
      
      context.checkPageBreak(rowHeight);
      
      doc.setDrawColor(0, 0, 0);
      doc.rect(marginX, context.cursorY, pageWidth - marginX * 2, rowHeight, "D");

      doc.line(marginX + 8, context.cursorY, marginX + 8, context.cursorY + rowHeight);
      doc.line(marginX + 76, context.cursorY, marginX + 76, context.cursorY + rowHeight);
      doc.line(marginX + 112, context.cursorY, marginX + 112, context.cursorY + rowHeight);
      doc.line(pageWidth - marginX - 35, context.cursorY, pageWidth - marginX - 35, context.cursorY + rowHeight);

      doc.setFont("Times", "normal");
      doc.setFontSize(8);
      doc.text(String(item.no), marginX + 2, context.cursorY + 5.5);
      
      itemWrap.forEach((line: string, idx: number) => {
        doc.text(line, marginX + 10, context.cursorY + 5.0 + (idx * 4.0));
      });

      doc.text(item.qty, marginX + 80, context.cursorY + 5.5);
      doc.text(`Rp ${item.unitPrice.toLocaleString('id-ID')}`, marginX + 115, context.cursorY + 5.5);
      
      doc.setFont("Times", "bold");
      doc.text(`Rp ${item.total.toLocaleString('id-ID')}`, pageWidth - marginX - 3, context.cursorY + 5.5, {
        align: "right",
      });

      context.cursorY += rowHeight;
    });

    context.cursorY += 4;
    context.checkPageBreak(25);
    
    // Totals Box
    doc.setFillColor(248, 248, 248);
    doc.rect(marginX, context.cursorY, pageWidth - marginX * 2, 18, "FD");
    
    doc.setFont("Times", "bold");
    doc.setFontSize(9.5);
    doc.text(`TOTAL ANGGARAN BERSIH: Rp ${r.totalEstimate.toLocaleString('id-ID')}`, marginX + 4, context.cursorY + 6);
    doc.text(`DANA CADANGAN DARURAT (10%): Rp ${r.emergencyFund.toLocaleString('id-ID')}`, marginX + 4, context.cursorY + 12);
    context.cursorY += 24;

    drawParagraph("CATATAN ANGGARAN", r.notes, 2);

    // Book Kas Ledger
    const transactions = r.transactions || [];
    if (transactions.length > 0) {
      context.checkPageBreak(12);
      doc.setFont("Times", "bold");
      doc.setFontSize(12);
      doc.text("REALISASI ARUS KAS (BUKU KAS UMUM)", marginX, context.cursorY);
      context.cursorY += 6;

      doc.setFillColor(240, 240, 240);
      doc.rect(marginX, context.cursorY, pageWidth - marginX * 2, 8, "FD");
      
      doc.setFontSize(8.5);
      doc.text("Tanggal", marginX + 2, context.cursorY + 5.5);
      doc.text("Keterangan", marginX + 26, context.cursorY + 5.5);
      doc.text("Kategori", marginX + 90, context.cursorY + 5.5);
      doc.text("Tipe", marginX + 130, context.cursorY + 5.5);
      doc.text("Nominal", pageWidth - marginX - 3, context.cursorY + 5.5, { align: "right" });

      doc.line(marginX + 24, context.cursorY, marginX + 24, context.cursorY + 8);
      doc.line(marginX + 86, context.cursorY, marginX + 86, context.cursorY + 8);
      doc.line(marginX + 126, context.cursorY, marginX + 126, context.cursorY + 8);
      doc.line(pageWidth - marginX - 32, context.cursorY, pageWidth - marginX - 32, context.cursorY + 8);

      context.cursorY += 8;

      transactions.forEach((tx) => {
        const descWrap = doc.splitTextToSize(tx.description, 60);
        const rowHeight = Math.max(8, descWrap.length * 4.2 + 2);
        
        context.checkPageBreak(rowHeight);
        
        doc.rect(marginX, context.cursorY, pageWidth - marginX * 2, rowHeight, "D");

        doc.line(marginX + 24, context.cursorY, marginX + 24, context.cursorY + rowHeight);
        doc.line(marginX + 86, context.cursorY, marginX + 86, context.cursorY + rowHeight);
        doc.line(marginX + 126, context.cursorY, marginX + 126, context.cursorY + rowHeight);
        doc.line(pageWidth - marginX - 32, context.cursorY, pageWidth - marginX - 32, context.cursorY + rowHeight);

        doc.setFont("Times", "normal");
        doc.setFontSize(8);
        doc.text(tx.date, marginX + 2, context.cursorY + 5.5);
        
        descWrap.forEach((line: string, i: number) => {
          doc.text(line, marginX + 26, context.cursorY + 5.0 + (i * 4.0));
        });

        doc.text(tx.category, marginX + 90, context.cursorY + 5.5);
        doc.text(tx.type === "in" ? "Masuk" : "Keluar", marginX + 130, context.cursorY + 5.5);
        
        doc.setFont("Times", "bold");
        doc.text(`Rp ${tx.amount.toLocaleString('id-ID')}`, pageWidth - marginX - 3, context.cursorY + 5.5, { align: "right" });
        
        context.cursorY += rowHeight;
      });

      const totalInflows = transactions.filter(tx => tx.type === "in").reduce((sum, tx) => sum + tx.amount, 0);
      const totalOutflows = transactions.filter(tx => tx.type === "out").reduce((sum, tx) => sum + tx.amount, 0);
      const balance = totalInflows - totalOutflows;

      context.cursorY += 4;
      context.checkPageBreak(25);

      doc.setFillColor(248, 248, 248);
      doc.rect(marginX, context.cursorY, pageWidth - marginX * 2, 18, "FD");
      doc.setFont("Times", "bold");
      doc.setFontSize(9);
      doc.text(`TOTAL KAS MASUK: Rp ${totalInflows.toLocaleString('id-ID')}`, marginX + 4, context.cursorY + 5.5);
      doc.text(`TOTAL KAS KELUAR: Rp ${totalOutflows.toLocaleString('id-ID')}`, marginX + 4, context.cursorY + 11);
      doc.text(`SURPLUS/DEFISIT KAS: Rp ${balance.toLocaleString('id-ID')}`, marginX + 4, context.cursorY + 16.5);
      context.cursorY += 24;
    }
  }
  else if (selectedTab === "lpj" && generatedDocs.lpj) {
    const l = generatedDocs.lpj;
    
    // Draw Letterhead on Page 1
    drawKopSurat();

    // Document Title wrapped to avoid page overflows
    doc.setFont("Times", "bold");
    doc.setFontSize(13);
    const titleLines = doc.splitTextToSize(l.coverTitle.toUpperCase(), pageWidth - marginX * 2);
    titleLines.forEach((line: string) => {
      context.checkPageBreak(6);
      doc.text(line, pageWidth / 2, context.cursorY, { align: "center" });
      context.cursorY += 5.5;
    });
    context.cursorY += 6;

    // Latar Belakang
    doc.setFont("Times", "bold");
    doc.setFontSize(11);
    doc.text("1. PENDAHULUAN & LATAR BELAKANG", marginX, context.cursorY);
    context.cursorY += 4;
    drawHtmlText(doc, l.latarBelakang, context, 10);
    context.cursorY += 4;

    // Realisasi Kegiatan
    context.checkPageBreak(20);
    doc.setFont("Times", "bold");
    doc.setFontSize(11);
    doc.text("2. TUJUAN & REALISASI JALANNYA ACARA", marginX, context.cursorY);
    context.cursorY += 4;
    drawHtmlText(doc, l.realisasiKegiatan, context, 10);
    context.cursorY += 4;

    // Evaluasi
    context.checkPageBreak(20);
    doc.setFont("Times", "bold");
    doc.setFontSize(11);
    doc.text("3. EVALUASI UMUM ACARA", marginX, context.cursorY);
    context.cursorY += 4;
    drawHtmlText(doc, l.evaluasiAcara, context, 10);
    context.cursorY += 4;

    // Kendala
    drawBulletList("4. KUMPULAN KENDALA LAPANGAN", l.kendala || []);

    // Solusi
    drawBulletList("5. SOLUSI & REKOMENDASI TAHUN DEPAN", l.solusiRekomendasi || []);

    // Catatan Keuangan & Dokumen
    context.checkPageBreak(25);
    doc.setFont("Times", "bold");
    doc.setFontSize(11);
    doc.text("6. CATATAN ANGGARAN & DOKUMENTASI", marginX, context.cursorY);
    context.cursorY += 5;

    drawDetailLine("•", "Realisasi Kas", l.realisasiAnggaranNotes);
    drawDetailLine("•", "Lampiran Dokumen", l.dokumentasiNotes || "-");
    context.cursorY += 6;

    // Penutup
    context.checkPageBreak(20);
    doc.setFont("Times", "bold");
    doc.setFontSize(11);
    doc.text("7. PENUTUP REKAP", marginX, context.cursorY);
    context.cursorY += 4;
    drawHtmlText(doc, l.penutup, context, 10);
    context.cursorY += 6;

    // Signatures
    drawLembarPengesahan(l);
  } 
  else if (selectedTab === "healthScore" && generatedDocs.healthScore) {
    const h = generatedDocs.healthScore;
    context.checkPageBreak(12);
    doc.setFont("Times", "bold");
    doc.setFontSize(13);
    doc.text(`EVENT HEALTH REPORT: KESIAPAN ${h.scoreOverall}%`, marginX, context.cursorY);
    context.cursorY += 6;

    drawBulletList("KELEBIHAN KONSEP ACARA", h.strengths || []);
    drawBulletList("REKOMENDASI PERBAIKAN SEGERA (NEXT STEPS)", h.nextSteps || []);
    doc.addPage(); // Start risks on its own page
    context.cursorY = 25;
    drawBulletList("POTENSI ANCAMAN / RISIKO EVENT", h.potentialRisks || []);
    
    if (h.missingInfo) {
      drawBulletList("DATA YANG PERLU DILENGKAPI PANITIA", h.missingInfo || []);
    }
  } 
  else if (selectedTab === "emergencyMode" && generatedDocs.emergencyMode) {
    const em = generatedDocs.emergencyMode;
    context.checkPageBreak(12);
    doc.setFont("Times", "bold");
    doc.setFontSize(13);
    doc.text("EMERGENCY MITIGASI SYSTEM (H-3 RAPID)", marginX, context.cursorY);
    context.cursorY += 6;

    drawBulletList("LIMA PRIORITAS UTAMA ACARA", em.topPriorities || []);
    drawBulletList("PENDUKUNG UTAMA YANG HARUS SELESAI HARI INI", em.filesFinalized || []);
    
    context.checkPageBreak(15);
    doc.setFont("Times", "bold");
    doc.setFontSize(11);
    doc.text("RENCANA AKSI HARIAN (DAY-BY-DAY PLAN)", marginX, context.cursorY);
    context.cursorY += 6;

    em.actionPlanDays.forEach(p => {
      context.checkPageBreak(8);
      doc.setFont("Times", "bold");
      doc.setFontSize(9.5);
      doc.text(p.day, marginX, context.cursorY);
      
      doc.setFont("Times", "normal");
      doc.text(`: ${p.action}`, marginX + 22, context.cursorY);
      context.cursorY += 5.5;
    });
  }

  // Post-process to add formal centered page numbering
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFont("Times", "normal");
    doc.setFontSize(9);
    doc.setTextColor(100, 100, 100);
    doc.text(`${i}`, pageWidth / 2, pageHeight - 10, { align: "center" });
  }

  // Save the generated PDF file natively
  const fileName = `SekreAI_${docType.replace(/\s+/g, "_")}_${brief.eventName.replace(/\s+/g, "_")}.pdf`;
  doc.save(fileName);
}
