export type DomainAccent = "cobalt" | "teal" | "coral" | "amber";

export interface ProjectMetric {
  label: string;
  value: string;
  note?: string;
  tone?: "default" | "warning" | "positive" | "accent";
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
  label?: string;
}

export interface ProjectCodeSnippet {
  title: string;
  language: string;
  sourcePath: string;
  explanation: string;
  code: string;
}

export interface ProjectChartConfig {
  type: "finance-discrepancy" | "finance-trend" | "ecommerce-reviews" | "retail-cancellations" | "hospital-capacity";
  title: string;
  subtitle: string;
  sourceNote: string;
}

export interface CaseStudy {
  slug: string;
  number: string;
  domain: string;
  title: string;
  shortTitle: string;
  roleLabel: string;
  accent: DomainAccent;
  tagline: string;
  businessProblem: string;
  keyFindingLabel: string;
  keyFindingValue: string;
  keyFindingDetail: string;
  dataCheck: string;
  stack: string[];
  dataset: {
    source: string;
    size: string;
    period: string;
    license?: string;
  };
  repoUrl: string;
  liveUrl?: string;
  primaryScreenshot: ProjectScreenshot;
  screenshots: ProjectScreenshot[];
  metrics: ProjectMetric[];
  star: {
    situation: string;
    task: string;
    action: string[];
    result: string[];
    businessImplication: string[];
  };
  technicalDeepDive: {
    title: string;
    points: {
      heading: string;
      detail: string;
    }[];
  };
  architectureSteps?: {
    step: string;
    label: string;
    detail: string;
  }[];
  codeSnippet?: ProjectCodeSnippet;
  chart?: ProjectChartConfig;
  limitations: string[];
  individualContributionNote?: string;
  recruiterTakeaways: string[];
  suggestedQuestions: string[];
}

export interface AdditionalProject {
  slug?: string;
  title: string;
  domain: string;
  summary: string;
  metrics: string[];
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  screenshot?: string;
  screenshotAlt?: string;
  note?: string;
  accent: DomainAccent;
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  accent: DomainAccent;
  items: {
    name: string;
    evidenceProjectSlug?: string;
    evidenceLabel?: string;
  }[];
}
