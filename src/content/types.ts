// Shapes for every content file under src/content. Layout components read
// these types, so a content edit that breaks the shape fails `astro check`.

export interface Link {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  /** Other spellings people search for. Used in SEO tags only, never displayed. */
  alternateNames: string[];
  role: string;
  /** Secondary titles shown under the role in the hero. */
  focus: string[];
  headline: string;
  pitch: string;
  location: string;
  email: string;
  linkedin: string;
  github: string;
  siteUrl: string;
  description: string;
  knowsAbout: string[];
}

export interface Contribution {
  title: string;
  body: string;
  evidence: Link;
}

export interface CapabilityGroup {
  id: string;
  title: string;
  outcome: string;
  items: string[];
  seenIn: Link[];
}

/** One box in an architecture figure. `lane` groups boxes into rows. */
export interface FigureNode {
  id: string;
  label: string;
  note?: string;
  kind?: 'input' | 'model' | 'tool' | 'guard' | 'human' | 'output' | 'store';
}

export interface FigureEdge {
  from: string;
  to: string;
  label?: string;
}

export interface ArchitectureFigure {
  caption: string;
  /** Rows of node ids, drawn top to bottom. Each row is laid out left to right. */
  rows: string[][];
  nodes: FigureNode[];
  edges: FigureEdge[];
}

export interface CaseStudy {
  id: string;
  title: string;
  summary: string;
  problem: string;
  constraints: string[];
  built: string[];
  /** Left out for internal tools, which are described by features only. */
  architecture?: ArchitectureFigure;
  quality: string[];
  outcome: string;
  decisions: string[];
  stack?: string[];
  repoNote?: string;
}

export interface TimelineEntry {
  period: string;
  title: string;
  org?: Link | { label: string };
  body: string;
  tags: string[];
}

export interface ClientProject {
  name: string;
  href?: string;
  body: string;
}

export interface EducationEntry {
  school: string;
  award: string;
  period: string;
}

export type TraceStepKind = 'input' | 'thought' | 'tool_call' | 'tool_result' | 'guard' | 'decision' | 'output';

export interface TraceStep {
  t: number;
  kind: TraceStepKind;
  title: string;
  detail: string;
  tool?: string;
  args?: Record<string, unknown>;
  result?: unknown;
  status?: 'ok' | 'warn' | 'hold';
}

export interface AgentTrace {
  id: string;
  title: string;
  disclaimer: string;
  mode: 'demo' | 'live';
  email: { from: string; subject: string; body: string };
  steps: TraceStep[];
}
