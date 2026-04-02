/**
 * Emoko PDF Report Generator
 * Uses jsPDF to create a parent behavioral report
 */

function generateReport(reportData) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF('p', 'mm', 'a4');

  const pageWidth = 210;
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  // Colors
  const amber = [239, 159, 39];
  const teal = [29, 158, 117];
  const coral = [216, 90, 48];
  const darkText = [58, 50, 38];
  const lightBg = [250, 238, 218];
  const white = [255, 255, 255];

  // Helper: add page if needed
  function checkPage(neededHeight) {
    if (y + neededHeight > 275) {
      doc.addPage();
      y = margin;
    }
  }

  // === HEADER ===
  doc.setFillColor(...lightBg);
  doc.roundedRect(margin, y, contentWidth, 35, 4, 4, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(...amber);
  doc.text('Emoko', margin + 10, y + 15);

  doc.setFontSize(10);
  doc.setTextColor(...darkText);
  doc.text('by Miko', margin + 48, y + 15);

  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...darkText);
  doc.text('Behavioral Report', margin + 10, y + 27);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(120, 120, 120);
  doc.text(reportData.timestamp, margin + contentWidth - 10, y + 27, { align: 'right' });

  y += 45;

  // === OVERVIEW BOX ===
  doc.setFillColor(...white);
  doc.setDrawColor(...amber);
  doc.setLineWidth(0.5);
  doc.roundedRect(margin, y, contentWidth, 30, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...amber);
  doc.text('Session Overview', margin + 8, y + 10);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(...darkText);
  doc.text(`Stories completed: ${reportData.totalRounds}`, margin + 8, y + 19);
  doc.text(`Constructive choices: ${reportData.totalConstructive}`, margin + 70, y + 19);
  doc.text(`Impulsive choices: ${reportData.totalImpulsive}`, margin + 130, y + 19);

  // Progress bar
  const barX = margin + 8;
  const barY = y + 23;
  const barW = contentWidth - 16;
  const barH = 4;
  const ratio = reportData.constructiveRatio;

  doc.setFillColor(230, 230, 230);
  doc.roundedRect(barX, barY, barW, barH, 2, 2, 'F');

  if (ratio > 0) {
    doc.setFillColor(...teal);
    doc.roundedRect(barX, barY, barW * ratio, barH, 2, 2, 'F');
  }

  y += 40;

  // === BEHAVIORAL PATTERN ===
  checkPage(50);
  doc.setFillColor(...lightBg);
  doc.roundedRect(margin, y, contentWidth, 8, 3, 3, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...amber);
  doc.text('Behavioral Pattern', margin + 8, y + 6);
  y += 14;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(...darkText);
  const patternLines = doc.splitTextToSize(reportData.pattern, contentWidth - 16);
  doc.text(patternLines, margin + 8, y);
  y += patternLines.length * 5 + 10;

  // === CATEGORY INSIGHTS ===
  reportData.categoryInsights.forEach((insight, idx) => {
    checkPage(60);

    doc.setFillColor(...white);
    doc.setDrawColor(220, 220, 220);
    doc.setLineWidth(0.3);

    const insightLines = doc.splitTextToSize(insight.insight, contentWidth - 20);
    const boxHeight = 45 + insightLines.length * 5;
    doc.roundedRect(margin, y, contentWidth, boxHeight, 3, 3, 'FD');

    // Category badge
    let badgeColor;
    switch (insight.category.toLowerCase()) {
      case 'angry': badgeColor = coral; break;
      case 'fear': badgeColor = [123, 97, 193]; break;
      case 'sadness': badgeColor = [91, 141, 184]; break;
      case 'excitement': badgeColor = amber; break;
      default: badgeColor = amber;
    }

    doc.setFillColor(...badgeColor);
    doc.roundedRect(margin + 8, y + 6, 30, 7, 2, 2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...white);
    doc.text(insight.category, margin + 23, y + 11, { align: 'center' });

    // Story title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...darkText);
    doc.text(`${insight.storyTitle}`, margin + 44, y + 11);

    // Character
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(120, 120, 120);
    doc.text(`Character: ${insight.character}`, margin + 8, y + 21);

    // Choice details
    let choiceY = y + 28;
    insight.choices.forEach((choice, ci) => {
      const label = choice.isConstructive ? 'Constructive' : 'Impulsive';
      const labelColor = choice.isConstructive ? teal : coral;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(...labelColor);
      doc.text(`Decision ${ci + 1}: ${label}`, margin + 8, choiceY);
      choiceY += 5;
    });

    // Insight text
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...darkText);
    doc.text(insightLines, margin + 8, choiceY + 2);

    y += boxHeight + 8;
  });

  // === SUGGESTIONS FOR PARENTS ===
  checkPage(60);
  doc.setFillColor(...lightBg);
  doc.roundedRect(margin, y, contentWidth, 8, 3, 3, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...amber);
  doc.text('Suggestions for Parents', margin + 8, y + 6);
  y += 14;

  reportData.suggestions.forEach((suggestion, i) => {
    checkPage(20);
    doc.setFillColor(...white);
    doc.setDrawColor(220, 220, 220);
    doc.setLineWidth(0.2);

    const suggLines = doc.splitTextToSize(suggestion, contentWidth - 24);
    const suggHeight = suggLines.length * 5 + 8;
    doc.roundedRect(margin, y, contentWidth, suggHeight, 2, 2, 'FD');

    // Number circle
    doc.setFillColor(...teal);
    doc.circle(margin + 8, y + suggHeight / 2, 3, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...white);
    doc.text(`${i + 1}`, margin + 8, y + suggHeight / 2 + 1, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...darkText);
    doc.text(suggLines, margin + 16, y + 6);

    y += suggHeight + 4;
  });

  // === FOOTER ===
  checkPage(20);
  y += 10;
  doc.setDrawColor(...amber);
  doc.setLineWidth(0.5);
  doc.line(margin, y, margin + contentWidth, y);
  y += 8;

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8);
  doc.setTextColor(150, 150, 150);
  doc.text('This report is generated by Emoko by Miko and is intended as a helpful observation tool.', margin, y);
  y += 4;
  doc.text('It is not a clinical assessment. For concerns about your child\'s emotional development, please consult a qualified professional.', margin, y);

  // Save
  doc.save(`Emoko_Report_${new Date().toISOString().slice(0, 10)}.pdf`);
}
