import { jsPDF } from 'jspdf';

export function downloadResearchChallengePdf(): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 56;
  const maxWidth = pageWidth - margin * 2;
  let y = 64;

  const checkPageBreak = (needed = 60) => {
    if (y + needed > doc.internal.pageSize.getHeight() - 60) {
      doc.addPage();
      y = 64;
    }
  };

  const addTitle = (text: string, size = 18, spaceAfter = 10) => {
    checkPageBreak(size + spaceAfter + 12);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(size);
    doc.setTextColor(12, 18, 28);
    const lines = doc.splitTextToSize(text, maxWidth);
    doc.text(lines, margin, y);
    y += lines.length * (size * 1.25) + spaceAfter;
  };

  const addBody = (text: string, size = 10.5, spaceAfter = 10) => {
    checkPageBreak(40);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(size);
    doc.setTextColor(45, 55, 72);
    const lines = doc.splitTextToSize(text, maxWidth);
    doc.text(lines, margin, y);
    y += lines.length * (size * 1.45) + spaceAfter;
  };

  const addMeta = (text: string) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(90, 104, 124);
    doc.text(text, margin, y);
    y += 16;
  };

  // Header block
  addMeta('KALA.AI  |  RESEARCH WORKING PAPER  |  TIME MODEL');
  addTitle('TIME MODEL: Understanding Human Continuity Through Time', 21, 8);
  addMeta('Author: Chigateri Rajesha (Independent AI Researcher, Founder — Kala.ai)  |  Contact: rajeshac456@gmail.com');

  doc.setDrawColor(210, 218, 228);
  doc.line(margin, y, pageWidth - margin, y);
  y += 22;

  addTitle('Abstract', 13, 6);
  addBody(
    'Contemporary artificial intelligence excels at modeling static or bounded artifacts—text, images, code, and isolated physical environments. Yet human life is not a static dataset. A human being is a continuously evolving temporal process whose routines, goals, memories, knowledge, environment, relationships, and decisions reshape one another across time. Kala.ai introduces TIME MODEL as an open foundational research challenge: can intelligence treat time not merely as metadata or timestamping, but as a primary structural dimension for modeling human continuity under explicit human control?'
  );

  addTitle('1. The Central Research Question', 13, 6);
  addBody(
    'Can we build a model that learns the changing state of a human across time and uses that understanding to improve intelligence, assistance, and human-robot collaboration?'
  );
  addBody(
    'We do not claim this problem is solved. Rather, we propose that moving from Language Models to Human Models through Time represents one of the foundational scientific challenges for the next era of intelligence.'
  );

  addTitle('2. Why Time Is an Input to Intelligence', 13, 6);
  addBody(
    'In current systems, interaction resets or collapses into flat token histories. In reality, time structures human cognition: memories consolidate during rest, goals reshape present attention, decisions constrain future states, and feedback alters behavior across 24-hour circadian loops and multi-year arcs. In TIME MODEL, state transitions follow a continuous loop: Human -> Memory -> Time -> Behavior -> Goals -> Prediction -> Action -> Feedback -> Learning -> Repeat. There is no final static state.'
  );

  addTitle('3. Core Architectural Principles & Human Control', 13, 6);
  addBody(
    'A Human Model must never claim omniscient comprehension of an individual. It must learn strictly from information a person chooses to provide and enforce six non-negotiable guarantees: (1) Explicit Correction, (2) Selective Deletion, (3) Transparent Inspection, (4) Sovereign Privacy, (5) Calibrated Uncertainty, and (6) Unconditional User Control.'
  );

  addTitle('4. Seven Open Research Challenges', 13, 6);
  const challenges = [
    '01. Temporal Memory: Organizing long-horizon episodic salience, forgetting, and consolidation.',
    '02. Continual Learning: Adapting seamlessly to shifting habits and beliefs without catastrophic forgetting.',
    '03. Human State Representation: Capturing non-stationary latent state across goals, context, and behavior.',
    '04. Temporal Prediction: Improving foresight with calibrated uncertainty across 24-hour and multi-week horizons.',
    '05. Privacy & Sovereignty: Guaranteeing user-owned, inspectable, and revocable temporal representations.',
    '06. Physical Intelligence & Robotics: Testing the hypothesis that Human Models turn robots from environmental tools into collaborators.',
    '07. Longitudinal Evaluation: Designing scientific benchmarks for temporal continuity, adaptation, and real assistance.',
  ];
  challenges.forEach((c) => addBody(c, 10, 6));

  addTitle('5. From Human Model to Physical Intelligence (Hypothesis)', 13, 6);
  addBody(
    'Research Hypothesis: A robot that understands the environment is useful; a robot that understands how a human works may become a collaborator. Across laboratories, manufacturing, aerospace, accessibility, and household assistance, pairing Physical AI with temporal human continuity could allow embodied systems to synchronize with human workflow, timing, and intent.'
  );

  addTitle('6. Open Collaboration', 13, 6);
  addBody(
    'Kala.ai is an early-stage independent research initiative looking for its first research collaborators across AI/ML, continual learning, cognitive science, neuroscience, HCI, and robotics. Reach out at rajeshac456@gmail.com.'
  );

  doc.save('Kala_AI_TIME_MODEL_Research_Challenge.pdf');
}
