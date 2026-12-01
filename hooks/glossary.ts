export type Entry = { term: string; pattern: RegExp; text: string }

const e = (term: string, pattern: RegExp, text: string): Entry => ({ term, pattern, text })

export const GLOSSARY: Entry[] = [
  e('Repositorio', /\b(repositor(io|ios|y|ies)|repos?)\b/i, 'La carpeta del proyecto con todo su historial de cambios. Es como un archivador que recuerda cada versión de cada archivo.'),
  e('Commit', /\bcommits?\b|\bcommitear\b/i, 'Una "foto" guardada de tus cambios con un mensaje que explica qué hiciste. Es un punto al que siempre puedes volver.'),
  e('Branch (rama)', /\bbranch(es)?\b|\bramas?\b/i, 'Una línea de trabajo paralela. Permite probar cambios sin tocar la versión principal hasta que estén listos.'),
  e('Main / master', /\b(main|master)\b(?= branch|\b)/, 'La rama principal del proyecto: la versión "oficial" de la que parten y a la que vuelven las demás ramas.'),
  e('Merge (fusionar)', /\bmerge(d|s|ar)?\b|\bfusionar\b/i, 'Juntar los cambios de una rama con otra, normalmente para incorporar un trabajo terminado a la rama principal.'),
  e('Pull request (PR)', /\bpull requests?\b|\bPRs?\b/, 'Una petición para que revisen y acepten tus cambios. Es el lugar donde el equipo comenta el código antes de fusionarlo.'),
  e('Fork', /\bforks?\b|\bforke(ar|ado)\b/i, 'Tu copia personal de un repositorio ajeno, en tu cuenta. Puedes cambiarla libremente y luego proponer cambios al original.'),
  e('Clone', /\bclon(e|ar|ado)\b/i, 'Descargar una copia completa de un repositorio a tu ordenador para trabajar con ella.'),
  e('Push', /\bpush(ed|ear)?\b/i, 'Subir tus commits locales al repositorio remoto (por ejemplo, a GitHub).'),
  e('Pull', /\bpull\b(?! request)/i, 'Traer a tu ordenador los cambios nuevos del repositorio remoto y aplicarlos a tu copia.'),
  e('Fetch', /\bfetch\b/i, 'Consultar y descargar los cambios del remoto sin aplicarlos todavía. Es "mirar qué hay de nuevo".'),
  e('Rebase', /\brebas(e|ed|ing|ear)\b/i, 'Reaplicar tus commits encima de la versión más reciente de otra rama, para que el historial quede en línea recta.'),
  e('Cherry-pick', /\bcherry[- ]pick/i, 'Copiar un commit concreto de una rama a otra, sin traerse el resto.'),
  e('Conflicto de merge', /\b(merge )?conflicts?\b|\bconflictos?\b/i, 'Ocurre cuando dos personas cambiaron la misma parte de un archivo y Git no sabe cuál quedarse. Hay que decidirlo a mano.'),
  e('Remote / origin', /\b(remote|remoto|origin|upstream)\b/i, 'La copia del repositorio que vive en un servidor (GitHub). "origin" es su nombre habitual; "upstream" suele ser el original de un fork.'),
  e('Staging (git add)', /\bstag(e|ed|ing)\b|\bgit add\b/i, 'La zona de preparación: eliges qué cambios entrarán en el próximo commit.'),
  e('Checkout / switch', /\bcheckout\b|\bgit switch\b/i, 'Cambiar de rama o de versión para trabajar en ella.'),
  e('Stash', /\bstash(ed)?\b/i, 'Guardar temporalmente cambios a medias, dejando la carpeta limpia, para recuperarlos más tarde.'),
  e('Diff', /\bdiffs?\b/i, 'La comparación entre dos versiones: qué líneas se añadieron (verde) y cuáles se quitaron (rojo).'),
  e('HEAD', /\bHEAD\b/, 'Un marcador que indica en qué commit estás ahora mismo.'),
  e('Tag', /\btags?\b(?=.*(versi|release|v\d))|\bgit tag\b/i, 'Una etiqueta fija sobre un commit, normalmente para marcar una versión (v1.0, v2.3...).'),
  e('Release', /\breleases?\b/i, 'Una versión publicada del proyecto, con notas de cambios y archivos descargables.'),
  e('Issue', /\bissues?\b/i, 'Una ficha para reportar un error, pedir una mejora o discutir una tarea. Es la lista de pendientes del proyecto.'),
  e('Review (revisión)', /\b(code )?reviews?\b|\breviewers?\b/i, 'Cuando otra persona lee tus cambios en una PR, comenta y la aprueba o pide modificaciones.'),
  e('Squash', /\bsquash(ed)?\b/i, 'Combinar varios commits en uno solo para dejar el historial más limpio.'),
  e('Revert', /\brevert(ed|ir)?\b/i, 'Crear un commit nuevo que deshace los cambios de otro, sin borrar el historial.'),
  e('Reset', /\bgit reset\b|\breset --hard\b/i, 'Mover la rama a un commit anterior. Con --hard además descarta los cambios: úsalo con cuidado.'),
  e('Force push', /\bforce[- ]push|--force(-with-lease)?\b/i, 'Sobrescribir el historial del remoto con el tuyo. Peligroso en ramas compartidas porque puede borrar trabajo ajeno.'),
  e('GitHub Actions', /\b(github )?actions?\b|\bworkflows?\b/i, 'Automatizaciones que GitHub ejecuta solas ante eventos (un push, una PR): pasar tests, compilar, desplegar...'),
  e('CI/CD', /\bCI(\/CD)?\b|\bpipelines?\b/, 'Integración y entrega continuas: cada cambio se prueba (CI) y se despliega (CD) automáticamente.'),
  e('Gist', /\bgists?\b/i, 'Un mini repositorio para compartir un fragmento de código o una nota rápida.'),
  e('README', /\bREADME\b/i, 'El archivo de presentación del proyecto: qué es, cómo instalarlo y cómo usarlo. GitHub lo muestra en la portada.'),
  e('.gitignore', /\.gitignore\b/i, 'Lista de archivos o carpetas que Git debe ignorar (contraseñas, temporales, dependencias...).'),
  e('Star', /\bstarred\b|\bgithub stars?\b|\bestrellas? (en|de) github\b/i, 'Un "me gusta" a un repositorio; sirve también para guardarlo en favoritos.'),
  e('Collaborator', /\bcollaborators?\b|\bcolaboradores?\b/i, 'Persona con permiso para escribir directamente en un repositorio.'),
  e('Organización', /\borgani[sz]ations?\b|\borgs?\b/i, 'Una cuenta compartida de equipo o empresa que agrupa repositorios y personas con permisos.'),
  e('Worktree', /\bworktrees?\b/i, 'Una segunda carpeta de trabajo del mismo repositorio, con otra rama, para trabajar en dos cosas a la vez.'),
  e('SHA / hash', /\bSHA\b|\bhash(es)?\b/i, 'El identificador único de un commit, una ristra como a1b2c3d. Sirve para referirse a él sin ambigüedad.'),
  e('Blame', /\bblame\b/i, 'Vista que muestra quién cambió cada línea de un archivo y en qué commit.'),
  e('Draft PR', /\bdraft\b/i, 'Una PR marcada como borrador: visible para comentar, pero aún no lista para fusionar.'),
  e('Codespaces', /\bcodespaces?\b/i, 'Un entorno de programación en la nube, listo en el navegador, sin instalar nada en tu equipo.'),
  e('Copilot', /\bcopilot\b/i, 'El asistente de IA de GitHub que sugiere código mientras escribes.'),
  e('Markdown', /\bmarkdown\b/i, 'Formato de texto sencillo (# títulos, **negrita**) que GitHub usa en README, issues y comentarios.'),
]

export function detect(text: string): string[] {
  return GLOSSARY.filter(g => g.pattern.test(text)).map(g => g.term)
}
