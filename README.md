# Glosario IA

Mod para Claude Code que abre un panel lateral y, cada vez que en la conversación aparece un término técnico, muestra su significado explicado de forma sencilla en español. Los términos más recientes aparecen arriba, con una etiqueta de categoría:

* **IA**: LLM, prompt, token, ventana de contexto, RAG, embeddings, fine-tuning, alucinación...
* **Agentes**: agente, subagente, MCP, tool use, skill, plugin, hook, CLAUDE.md, sandbox...
* **Código**: API, SDK, JSON, Python, TypeScript, entorno virtual, tests, async, regex...
* **Local**: Ollama, LM Studio, llama.cpp, GGUF, cuantización, GPU/VRAM, CUDA, Docker...
* **Nube**: AWS/Azure/GCP, Bedrock/Vertex, serverless, Kubernetes, despliegue, CI/CD...
* **GitHub**: repositorio, commit, branch, merge, pull request, fork, rebase...

## Instalación

En la línea de comandos de una sesión de Claude Code:

```
/plugin install glosario-ia --marketplace JavierPalas/glosario-IA
```

Desde una terminal:

```
claude plugin install glosario-ia --marketplace JavierPalas/glosario-IA
```

Responde `y` para añadir el marketplace y elige el ámbito de usuario para tenerlo en todas tus sesiones.

En sesiones de Claude Code en la nube, añade al script de configuración del entorno:

```
claude plugin install glosario-ia --marketplace JavierPalas/glosario-IA --scope user || true
```

## Uso

* El panel se abre solo al iniciar la sesión.
* `/glosario` lo vuelve a abrir.
* `/glosario limpiar` lo vacía.

Para añadir o editar términos, modifica `hooks/glossary.ts`: cada entrada tiene categoría, nombre, patrón de detección y explicación.
