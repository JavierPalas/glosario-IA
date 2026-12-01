import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

import type { Seen } from '../types'
import { GLOSSARY, detect } from './glossary'

const PANE = 'glosario-github'
const TITLE = 'Glosario GitHub'
const seen = atom({ plugin: 'glosario-github', key: 'seen' } as const, [], { shape: 'seen-1' })
const byTerm = new Map(GLOSSARY.map(g => [g.term, g.text]))

function textOf(content: unknown): string {
  if (typeof content === 'string') return content
  if (!Array.isArray(content)) return ''
  return content
    .map((b: any) => (b && b.type === 'text' && typeof b.text === 'string' ? b.text : ''))
    .join('\n')
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'glosario', description: 'Abre el panel del glosario de GitHub (usa "/glosario limpiar" para vaciarlo)' })
    void $.ui.open({ id: PANE, title: TITLE })
    return next(e)
  })

  on('command.run', { command: 'glosario' }, async ($, e) => {
    if (/limpiar|clear/i.test(e.args)) {
      await update($, seen, () => [])
      return { text: 'Glosario vaciado.' }
    }
    await $.ui.open({ id: PANE, title: TITLE })
    return { text: 'Panel del glosario de GitHub abierto.' }
  })

  on('session.append', async ($, e, next) => {
    const stored = await next(e)
    if ((e.door === 'prompt' || e.door === 'response') && !e.agentId) {
      const found = detect(textOf(e.message.content))
      if (found.length > 0) {
        const now = Date.now()
        await update($, seen, list => {
          const map = new Map(list.map(s => [s.term, s]))
          for (const term of found) {
            const old = map.get(term)
            map.set(term, { term, count: (old?.count ?? 0) + 1, last: now })
          }
          return [...map.values()].sort((a, b) => b.last - a.last)
        })
      }
    }
    return stored
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Text } = $.ui.resolve(e)
    const list = await read($, seen)
    return (
      <Box flexDirection="column">
        {list.length === 0 && (
          <Text dimColor>Aún no ha salido ningún término de GitHub. Cuando aparezca, lo explicaré aquí.</Text>
        )}
        {list.map(s => (
          <Box flexDirection="column" marginBottom={1}>
            <Text bold color="cyan">{s.term}</Text>
            <Text>{byTerm.get(s.term) ?? ''}</Text>
          </Box>
        ))}
      </Box>
    )
  })
}
