import { jsPDF } from 'jspdf';
import { PoojaRitual, SamagriItem } from '../../shared/types';

export function downloadVidhiBookPdf(ritual: PoojaRitual, allItems: SamagriItem[]): void {
  const doc = new jsPDF({ unit: 'mm', format: 'a5' });
  const itemMap = new Map(allItems.map((i) => [i.id, i]));
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  const drawFrame = (pageNum: number) => {
    doc.setDrawColor(217, 83, 30);
    doc.setLineWidth(0.6);
    doc.rect(7, 7, pageWidth - 14, pageHeight - 14);
    doc.setDrawColor(201, 151, 58);
    doc.setLineWidth(0.25);
    doc.rect(9, 9, pageWidth - 18, pageHeight - 18);
    doc.setFontSize(8);
    doc.setTextColor(120, 105, 88);
    doc.text(`Anushthan Sacred Vidhi Book • Page ${pageNum}`, pageWidth / 2, pageHeight - 11, {
      align: 'center',
    });
  };

  // Cover Page
  drawFrame(1);
  doc.setFillColor(232, 248, 216);
  doc.roundedRect(14, 16, pageWidth - 28, 36, 4, 4, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(46, 111, 43);
  doc.text('ANUSHTHAN • SACRED VIDHI BOOK', pageWidth / 2, 27, { align: 'center' });

  doc.setFontSize(17);
  doc.setTextColor(26, 21, 16);
  const titleLines = doc.splitTextToSize(ritual.name, pageWidth - 36);
  doc.text(titleLines, pageWidth / 2, 37, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(92, 83, 70);
  doc.text(`${ritual.tithi} • ~${ritual.estimatedTimeMins} mins`, pageWidth / 2, 59, {
    align: 'center',
  });

  // Box-as-Vidhi Altar Packaging Guide
  doc.setFillColor(255, 244, 214);
  doc.roundedRect(14, 66, pageWidth - 28, 40, 3, 3, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(168, 46, 21);
  doc.text('Box-as-Vidhi: Unfold Your Sacred Chowki', 18, 74);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(45, 36, 28);
  const packNotes = [
    '1. Unfold the Anushthan lid flat to reveal the printed Ashtadala Lotus Chowki.',
    '2. Place Kalash on Zone [1], Mango Leaves & Nariyal atop, Diya on Zone [2].',
    '3. Keep Fresh Mandi pouch [Tier C] & Dairy [Tier B] in Zones [3]-[4].',
  ];
  doc.text(packNotes, 18, 81);

  // Required Samagri Checklist
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(26, 21, 16);
  doc.text('Samagri Checklist', 14, 117);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  let y = 123;
  for (const id of ritual.itemIds.slice(0, 14)) {
    const item = itemMap.get(id);
    if (!item) continue;
    doc.text(`[  ] ${item.name} (${item.unit})`, 16, y);
    y += 5.2;
    if (y > pageHeight - 20) break;
  }

  // Step-by-Step Vidhi Pages
  ritual.vidhiSteps.forEach((step, idx) => {
    doc.addPage();
    drawFrame(idx + 2);

    doc.setFillColor(255, 232, 220);
    doc.roundedRect(14, 16, pageWidth - 28, 16, 3, 3, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(217, 83, 30);
    doc.text(`STEP ${step.stepNumber} OF ${ritual.vidhiSteps.length}`, 18, 23);

    doc.setFontSize(13);
    doc.setTextColor(26, 21, 16);
    const stepTitle = doc.splitTextToSize(step.title, pageWidth - 32);
    doc.text(stepTitle, 14, 41);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(58, 49, 40);
    const instrLines = doc.splitTextToSize(step.instruction, pageWidth - 28);
    doc.text(instrLines, 14, 54);

    const afterInstrY = 54 + instrLines.length * 5 + 6;

    // Mantra box
    doc.setFillColor(250, 248, 243);
    doc.setDrawColor(229, 222, 201);
    doc.roundedRect(14, afterInstrY, pageWidth - 28, 42, 3, 3, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(168, 46, 21);
    doc.text('MEANING & MEDITATION', 18, afterInstrY + 7);

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9.5);
    doc.setTextColor(26, 21, 16);
    const meaningLines = doc.splitTextToSize(`"${step.meaning}"`, pageWidth - 36);
    doc.text(meaningLines, 18, afterInstrY + 14);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(110, 100, 86);
    doc.text(`Duration: ~${Math.max(1, Math.round(step.durationSec / 60))} mins`, 18, afterInstrY + 35);

    const itemsY = afterInstrY + 52;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(26, 21, 16);
    doc.text('Items Used from Your Anushthan Box:', 14, itemsY);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    let iy = itemsY + 6;
    for (const itemId of step.itemIdsUsed) {
      const it = itemMap.get(itemId);
      if (!it) continue;
      doc.text(`• ${it.name} — ${it.unit}`, 16, iy);
      iy += 5.5;
    }
  });

  doc.save(`${ritual.id}-vidhi-book.pdf`);
}
