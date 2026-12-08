// The hero graph: work from a business flows into an agent, out to its tools,
// through guards, and ends with a person or in production. The Three.js scene
// and the static SVG fallback both draw from this file.

export type HeroKind = 'input' | 'model' | 'tool' | 'guard' | 'human' | 'output';

export interface HeroNode {
  id: string;
  label: string;
  kind: HeroKind;
  /** Scene units. x runs left to right, y bottom to top, z towards the viewer. */
  pos: [number, number, number];
  /** Scroll progress (0 to 1) at which this node lights up. */
  stage: number;
}

export const heroNodes: HeroNode[] = [
  { id: 'email', label: 'Inbox', kind: 'input', pos: [-3.4, 1.5, 0.2], stage: 0 },
  { id: 'orders', label: 'Orders', kind: 'input', pos: [-3.7, 0, -0.4], stage: 0 },
  { id: 'calls', label: 'Patient calls', kind: 'input', pos: [-3.4, -1.5, 0.3], stage: 0 },
  { id: 'agent', label: 'Agent', kind: 'model', pos: [-0.6, 0, 0.6], stage: 0.18 },
  { id: 'catalog', label: 'Catalog tool', kind: 'tool', pos: [-1.9, 2.0, -0.8], stage: 0.36 },
  { id: 'rules', label: 'Rule engine', kind: 'tool', pos: [0.7, 2.1, -0.2], stage: 0.36 },
  { id: 'mcp', label: 'MCP server', kind: 'tool', pos: [-0.2, -2.1, -0.6], stage: 0.36 },
  { id: 'guard', label: 'Evals and guards', kind: 'guard', pos: [1.9, 0, 0.2], stage: 0.55 },
  { id: 'human', label: 'Person reviews', kind: 'human', pos: [3.6, 1.1, -0.2], stage: 0.74 },
  { id: 'prod', label: 'Production', kind: 'output', pos: [3.6, -1.1, 0.4], stage: 0.74 },
];

export const heroEdges: [string, string][] = [
  ['email', 'agent'],
  ['orders', 'agent'],
  ['calls', 'agent'],
  ['agent', 'catalog'],
  ['agent', 'rules'],
  ['agent', 'mcp'],
  ['agent', 'guard'],
  ['guard', 'human'],
  ['guard', 'prod'],
];

export const kindColor: Record<HeroKind, string> = {
  input: '#a6adc8',
  model: '#cba6f7',
  tool: '#89dceb',
  guard: '#f9e2af',
  human: '#f5c2e7',
  output: '#a6e3a1',
};
