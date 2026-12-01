export type Seen = { term: string; count: number; last: number }

declare module 'claude-code' {
  interface PluginState {
    'glosario-ia': { seen: Shaped<Seen[]> }
  }
}
