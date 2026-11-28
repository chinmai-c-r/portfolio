"use client";

import { FileDown } from "lucide-react";

const RESUME_PDF = "/chinmai-resume.pdf";

const ResumeLink = () => (
  <a
    href={RESUME_PDF}
    download="Chinmai-C-R-Resume.pdf"
    className="fixed right-4 top-4 z-[60] inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/85 px-4 py-2 text-sm font-medium text-foreground shadow-md backdrop-blur-md transition-colors hover:border-primary/50 hover:bg-primary hover:text-primary-foreground"
    aria-label="Download resume PDF"
  >
    <FileDown className="h-4 w-4 shrink-0 opacity-80" aria-hidden />
    Resume
  </a>
);

export default ResumeLink;