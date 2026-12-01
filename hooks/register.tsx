import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

import type { Seen } from '../types'
import { GLOSSARY, detect } from './glossary'
import type { Category } from './glossary'

const PANE = 'glosario-ia'
const TITLE = 'Glosario IA'
const seen = atom({ plugin: 'glosario-ia', key: 'seen' } as const, [], { shape: 'seen-1' })
const byTerm = new Map(GLOSSARY.map(g => [g.term, g]))
const COLOR: Record<Category, string> = {
  GitHub: 'cyan',
  IA: 'magenta',
  Agentes: 'yellow',
  Código: 'green',
  Local: 'blue',
  Nube: 'red',
}

function textOf(content: unknown): string {
  if (typeof content === 'string') return content
  if (!Array.isArray(content)) return ''
  return content
    .map((b: any) => (b && b.type === 'text' && typeof b.text === 'string' ? b.text : ''))
    .join('\n')
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'glosario',
      description: 'Abre el panel Glosario IA (usa "/glosario limpiar" para vaciarlo)',
    })
    void $.ui.open({ id: PANE, title: TITLE })
    return next(e)
  })

  on('command.run', { command: 'glosario' }, async ($, e) => {
    if (/limpiar|clear/i.test(e.args)) {
      await update($, seen, () => [])
      return { text: 'Glosario vaciado.' }
    }
    await $.ui.open({ id: PANE, title: TITLE })
    return { text: 'Panel Glosario IA abierto.' }
  })

  on('session.append', async ($, e, next) => {
    const stored = await next(e)
    if ((e.door === 'prompt' || e.door === 'response') && !e.agentId) {
      const found = detect(textOf(e.message.content))
      if (found.length > 0) {
        const now = Date.now()
        await update($, seen, list => {
          const map = new Map(list.map(s => [s.term, s]))
          for (const { term } of found) {
            const old = map.get(term)
            map.set(term, { term, count: (old?.count ?? 0) + 1, last: now })
          }
          return [...map.values()].sort((a, b) => b.last - a.last).slice(0, 150)
        })
      }
    }
    return stored
  }).catch(($, e, next) => next(e))

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Text } = $.ui.resolve(e)
    const list = (await read($, seen)).filter(s => byTerm.has(s.term))
    return (
      <Box flexDirection="column">
        {list.length === 0 && (
          <Text dimColor>
            Aún no ha salido ningún término de IA, programación o GitHub. Cuando aparezca, lo explicaré aquí.
          </Text>
        )}
        {list.map(s => {
          const g = byTerm.get(s.term)!
          return (
            <Box flexDirection="column" marginBottom={1}>
              <Text>
                <Text bold color={COLOR[g.cat]}>{g.term}</Text>
                <Text dimColor> · {g.cat}</Text>
              </Text>
              <Text>{g.text}</Text>
            </Box>
          )
        })}
      </Box>
    )
  })
}
