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

export interface CaseStudy {
  id: string;
  /** One word the hero particles spell for this use case. */
  word: string;
  /** What it does, in a few words anyone understands. */
  lead: string;
  /** A short paragraph for readers who are not engineers. */
  plain: string;
  /** Three steps the hero shows: the situation, what the AI does, the result. */
  steps: [string, string, string];
  title: string;
  summary: string;
  problem: string;
  constraints: string[];
  built: string[];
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
