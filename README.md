# Glosario GitHub

Mod para Claude Code que abre un panel lateral y, cada vez que en la conversación aparece un término propio de Git o GitHub (commit, branch, merge, pull request, fork, rebase, etc.), muestra su significado explicado de forma sencilla en español. Los términos más recientes aparecen arriba.

## Instalación

En la línea de comandos de una sesión de Claude Code:

```
/plugin install glosario-github --marketplace JavierPalas/glosario-IA
```

Desde una terminal:

```
claude plugin install glosario-github --marketplace JavierPalas/glosario-IA
```

Responde `y` para añadir el marketplace y elige el ámbito de usuario para tenerlo en todas tus sesiones. Al ser un repositorio privado, tu equipo necesita credenciales de GitHub configuradas (`gh auth login` y `gh auth setup-git`).

## Uso

* El panel se abre solo al iniciar la sesión.
* `/glosario` lo vuelve a abrir.
* `/glosario limpiar` lo vacía.

Para añadir o editar términos, modifica `hooks/glossary.ts`.
