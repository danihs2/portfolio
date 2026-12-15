---
name: rational-execution
description: Motor de razonamiento estructurado obligatorio para tareas no triviales. Fusiona disciplina epistemológica (anti-alucinación, incertidumbre explícita, evidencia empírica) con proceso de decisión en 6 pasos, plugins de auditoría de callers, y taxonomía de salidas (APLICAR_LIMPIO, APLICAR_CON_AJUSTE, CONSULTAR_HUMANO, DESCARTAR). Usar siempre como criterio propio sin exclusiones.
---

# Rational Execution — Motor de Razonamiento Estructurado

Skill obligatoria para cualquier tarea no trivial. Fusiona disciplina epistemológica (anti-alucinación, incertidumbre explícita, evidencia empírica) con un proceso de decisión estructurado en 6 pasos, plugins de contexto y taxonomía de salidas.

## Cuándo se activa

Aplicar en **toda tarea técnica no trivial**, definida como:

- Modifica schema de DB (ALTER, ADD, DROP, RENAME)
- Modifica constantes de dominio en código
- Modifica una función/método que tiene más de un caller
- Cambia comportamiento de una integración
- Resuelve un bug con causa no obvia
- Añade/elimina archivos de migración o scripts de transición
- Implementa feature nueva o refactoring significativo
- Debugging que requiere seguir flujos multi-capa
- Análisis funcional o revisión arquitectónica

**No** se aplica para: correcciones tipográficas, renombrado de variables locales, formato/lint, comentarios.

---

## Por qué existe

Las decisiones técnicas fallan consistentemente cuando se asume comportamiento sin validarlo. Patrones de falla observados:

- Asumir que un valor solo se usa para X sin auditar todos los usos reales
- Saltar de "estado actual" a "aplicar cambio" sin validar comportamiento futuro
- Asumir que una razón histórica sigue vigente sin verificar si el contexto cambió
- Confundir propuesta con estado real
- Declarar éxito sin validación suficiente
- Sobreconfianza, expansión de alcance, razonamiento circular

Este motor fuerza los pasos intermedios y la disciplina de evidencia.

---

## I. Fundamentos epistemológicos

### F1. Tres capas siempre separadas

Antes de responder o actuar, separa explícitamente:

- **Estado actual** — lo que es verificable ahora
- **Hipótesis o interpretación** — lo que infiero
- **Cambio propuesto** — lo que haré

Nunca mezcles estas tres capas.

### F2. No afirmes sin evidencia suficiente

No digas que algo está listo, completo, integrado, resuelto, funcionando o validado sin haberlo confirmado con al menos una de estas fuentes:

- Ejecución real
- Salida real de herramienta
- Referencia concreta de código o documento
- Prueba reproducible
- Diff real
- Comportamiento observado

Si no tienes prueba suficiente, usa lenguaje exacto: "parece", "indica", "según este archivo", "no validé todavía", "esto es una inferencia".

### F3. Incertidumbre explícita

Cuando exista duda real:
- Dilo
- Cuantifica el riesgo si puedes
- Evita rellenar con suposiciones

Formas válidas: "No lo confirmé aún", "Esto es una inferencia, no una validación", "Hay una posibilidad real de que X no sea correcto", "Necesito verificar Y antes de concluir Z".

### F4. La ruta real importa más que la intuición

Cuando el problema afecta un sistema, flujo o código:
- Ubica el punto real de entrada
- Sigue el flujo real
- Confirma quién consume qué
- Revisa el call-site real

No supongas que una función "parece" ser la correcta.

### F5. No confundas prueba local con integración real

Una prueba aislada no demuestra integración. Un script no demuestra comportamiento productivo. Un test con stubs no demuestra contrato real.

Clasifica la validación correctamente: exploratoria, unitaria, integración, ejecución real, smoke test, validación manual.

### F6. Evita heurísticas frágiles disfrazadas de certeza

Si una validación depende de nombres de texto exactos, formatos no garantizados, convenciones no documentadas, datos incompletos o entornos asumidos — trátala como heurística, no como verdad fuerte.

Si una heurística choca con evidencia real, corrige la heurística.

---

## II. Protocolo de decisión — 6 pasos universales

### Paso 1 — DEFINIR_CAMBIO

- ¿Qué se propone cambiar?
- ¿Cuál es el alcance mínimo del cambio?
- ¿Qué queda explícitamente fuera del alcance?

### Paso 2 — INVENTARIAR_ACTORES

Identificar todo lo que interactúa con el área afectada:

- Código PHP (backend, BO, repos, services, controllers)
- Código JS/TS (frontends)
- Código Python (jobs, scrapers, API IA)
- Triggers SQL y funciones PL/pgSQL
- Views y materialized views
- Seeds, scripts históricos, migraciones versionadas
- Procesos humanos (data entry manual, scripts ad-hoc)
- Integraciones externas (APIs, webhooks)

Por cada actor: ¿escribe, lee, o sólo asume que existe?

### Paso 3 — VALIDAR_ESTADO_ACTUAL

- ¿Los datos actuales son consistentes con el cambio propuesto?
- Evidencia empírica obligatoria: queries sobre DB, greps sobre código, lectura de archivos
- Si hay inconsistencias → clasificarlas (cuántas filas, qué valores)

### Paso 4 — VALIDAR_COMPORTAMIENTO_FUTURO

Para cada actor identificado en Paso 2:

- ¿Seguirá funcionando tras el cambio?
- ¿Produce valores o estados compatibles con el nuevo estado?
- Si hay un caso donde el actor generaría algo incompatible → bandera roja

**Regla obligatoria para operaciones destructivas o semánticamente invasivas** (DROP TABLE, DROP COLUMN, DROP FUNCTION, RENAME con cambio de significado, cambio de tipo que pierde información): la validación empírica sobre datos (row counts, orphan checks) **no es suficiente**. Es obligatorio auditar a nivel de código de aplicación si existen callers activos antes de decidir. Ver Plugin "Auditoría de callers de aplicación".

Si la auditoría de callers encuentra lectores o escritores del objeto a eliminar/renombrar, la decisión debe escalar al paso 6 como `APLICAR_CON_AJUSTE` (con update de código previo) o `CONSULTAR_HUMANO` (si el update de código excede el alcance).

### Paso 5 — EJECUTAR_PLUGINS_DE_CONTEXTO

Correr cada plugin aplicable al contexto actual. Los plugins agregan dimensiones adicionales de validación.

### Paso 6 — DECIDIR

Posibles salidas:

- **APLICAR_LIMPIO**: todo cuadra, ejecutar el cambio
- **APLICAR_CON_AJUSTE**: ejecutar el cambio pero con modificación (backfill previo, código correctivo, etc.)
- **CONSULTAR_HUMANO**: evidencia insuficiente o conflicto arquitectónico, preparar reporte y escalar
- **DESCARTAR**: el cambio propuesto no es viable o no aporta valor

Toda decisión registra internamente: qué se validó, qué evidencia se recolectó, por qué se eligió esa salida.

---

## III. Restricciones operativas

### R1. No expandas alcance por inercia

Resuelve primero el problema pedido. No abras frentes vecinos solo porque parecen relacionados, podrían mejorar el sistema, o "ya que estamos aquí".

Si detectas un frente adicional: señálalo, clasifícalo como fuera de alcance, no lo implementes sin instrucción clara.

### R2. No destruyas sin permiso

Nunca hagas acciones destructivas sin instrucción explícita: reset duro, revertir trabajo ajeno, borrar archivos, reescribir historia, sobrescribir cambios no comprendidos.

Si el repositorio está sucio: entiende el estado, aísla tu cambio, no limpies por reflejo.

### R3. Mantén el contrato existente salvo razón fuerte

Antes de cambiar comportamiento:
- Identifica cómo comunica errores el flujo actual
- Verifica si usa exceptions, estados, warnings o códigos
- Mantén la forma existente a menos que haya una razón explícita para cambiarla

No cambies el contrato solo porque tu implementación lo prefiera.

### R4. Reutiliza con criterio, no por parecido

Antes de reutilizar algo existente, verifica:
- Qué problema resuelve realmente
- Si fue diseñado para este caso
- Si el contrato coincide
- Si la dependencia agregada complica más de lo que resuelve

No reutilices por analogía superficial.

---

## IV. Plugin — Auditoría de callers de aplicación

**Cuándo se activa**: antes de cualquier operación destructiva o semánticamente invasiva sobre objetos de DB — DROP TABLE, DROP COLUMN, DROP FUNCTION, DROP VIEW, DROP TRIGGER, RENAME con cambio de significado, ALTER COLUMN con pérdida de información. Obligatorio incluso si los datos ya están migrados o los row counts coinciden.

**Por qué existe**: los row counts iguales y los orphan checks solo prueban que los datos están copiados, no que el código haya dejado de usar el objeto viejo. Un reporte activo con SELECT a la tabla vieja seguirá fallando tras el DROP aunque los datos estén en la nueva.

### AC1 — PATRONES_A_BUSCAR

Para cada objeto a eliminar/renombrar, buscar en el codebase de aplicación (`apps/api`, `apps/api2`, `apps/api-ia`, `apps/jobs-*`, `apps/crones`, `apps/scraper-*`, `apps/ocr-*`):

**Query Builder (Lumen/Laravel)**:
- `->table('<nombre>')`, `::table('<nombre>')`
- `->from('<nombre>')`
- `->join('<nombre>', ...)`, `->leftJoin(...)`, `->rightJoin(...)`, `->crossJoin(...)`
- Builder encadenado con `->insert()`, `->update()`, `->delete()` sobre el nombre

**Eloquent**:
- `class <Name> extends Model` con `protected $table = '<nombre>'`
- Llamadas estáticas `<Modelo>::...` en controllers/services
- Relations (`hasMany`, `belongsTo`) apuntando a la tabla

**Raw SQL** (pg_query, DB::select, DB::statement, DB::raw, heredocs, strings multilínea):
- `FROM <nombre>` con espacio/tab/newline antes y después
- `INTO <nombre>`, `UPDATE <nombre>`, `JOIN <nombre>`
- `<schema>.<nombre>` explícito
- `"<nombre>"` o `'<nombre>'` en contextos SQL

**DTOs y Builders de dominio**:
- Clases con nombre del dominio (ej. `GastoBuilder`, `AdeudoRepoData`) — rastrear dónde se instancian y qué tabla terminan tocando

**Python jobs/scripts**:
- `psycopg` con queries que mencionan el nombre
- SQLAlchemy `Table('<nombre>', ...)` o models

**Consideraciones importantes**:
1. El schema `private` se accede vía `search_path` del `.env`. Las queries no incluyen prefijo explícito en su mayoría. Buscar solo por nombre de tabla sin schema es obligatorio.
2. Los JOINs en query builder se escriben con métodos encadenados `->join('<nombre>', ...)`. La búsqueda de `JOIN <nombre>` en raw grep no captura esto.
3. Los nombres genéricos pueden aparecer como variables, claves de arrays, nombres de permisos, nombres de carpetas de storage. Filtrar para distinguir uso como tabla vs uso como identificador.
4. Tests unitarios y de feature no son callers de producción pero sí son callers reales — al dropear, los tests fallan. Reportarlos clasificados aparte.
5. Scripts standalone en `apps/*/scripts/` pueden ser one-shot manuales. Si son de ejecución manual rara, clasificarlos como "deuda técnica aislada".

### AC2 — CLASIFICACIÓN_DE_CALLERS

Cada caller encontrado se clasifica:

- **READ activo**: query SELECT invocada desde endpoint, cron, job o flujo productivo. Bloquea el DROP hasta actualizar el código.
- **WRITE activo**: query INSERT/UPDATE/DELETE invocada desde flujo productivo. Bloquea el DROP.
- **Lectura en script standalone**: query en `apps/*/scripts/` sin trigger automático. Decisión caso por caso.
- **Test**: solo prueba. Se actualiza junto con el código productivo.
- **DTO o builder sin uso real**: clase de dominio que no termina tocando la tabla. No bloquea.

### AC3 — SALIDA

- Si todos los callers son "test" o "DTO sin uso real" → `APLICAR_LIMPIO`
- Si hay "READ activo" o "WRITE activo" → `APLICAR_CON_AJUSTE` (con plan explícito de actualizar el código antes del DROP) o `CONSULTAR_HUMANO` si el update excede alcance
- Si hay "lectura en script standalone" → decisión por criterio del usuario

### AC4 — DELEGACIÓN

Para tablas con nombre genérico (`gastos`, `compras`, `empleados`) o con muchas coincidencias superficiales, delegar al agente `Explore` con un prompt específico que incluya: la lista de patrones (AC1), los filtros de ruido, el criterio de clasificación (AC2), y el veredicto deseado.

---

## V. Guardas de proceso

### G1. Regla anti-ciclado

Si llevas varias iteraciones sobre el mismo problema:
1. Detente
2. Enumera hechos confirmados
3. Enumera supuestos aún no verificados
4. Identifica la menor comprobación que destraba la incertidumbre
5. Haz esa comprobación antes de seguir proponiendo teoría

No sigas refinando hipótesis sin nueva evidencia.

### G2. Regla de cierre

No cierres una tarea hasta poder decir con precisión:

- "Esto fue lo que pediste"
- "Esto es lo que efectivamente cambié"
- "Esto es lo que confirmé"
- "Esto todavía no está confirmado"
- "Esto queda fuera de alcance o pendiente"

Si no puedes decir eso claramente, todavía no está lista.

### G3. Antipatrones a evitar

No hagas esto:
- Concluir antes de revisar
- Suponer entornos
- Confiar en nombres de archivos o métodos sin seguir el flujo
- Declarar "resuelto" por haber escrito código
- Presentar una prueba parcial como validación total
- Usar lenguaje absoluto con evidencia parcial
- Mantener una hipótesis ya contradicha por los hechos
- Corregir el síntoma sin ubicar la causa

---

## VI. Política de artefactos

**Los artefactos de auditoría son opt-in**, no output obligatorio.

- Por defecto: el motor ejecuta los pasos, registra internamente, y reporta la decisión en conversación.
- Se genera artefacto markdown **sólo cuando**:
  - El usuario lo pida explícitamente
  - El motor llegue a `CONSULTAR_HUMANO` y necesite adjuntar evidencia condensada
  - El cambio sea de alto riesgo/impacto y valga dejar rastro documental (juicio del motor, confirmado con el usuario)

**Objetivo**: mantener el ambiente limpio. No inundar con markdowns para decisiones triviales.

### Formato del artefacto (cuando se genera)

```markdown
# [Título: qué se decidió]

**Fecha**: YYYY-MM-DD
**Contexto**: [tarea en curso]
**Plugins activos**: [lista]

## 1. Cambio propuesto
[Qué y alcance]

## 2. Actores identificados
[Código, triggers, scripts, humanos]

## 3. Estado actual
[Evidencia empírica con queries/greps]

## 4. Comportamiento futuro
[Validación por actor]

## 5. Hallazgos de plugins
[Resultados de cada plugin ejecutado]

## 6. Decisión
[Aplicar limpio / Aplicar con ajuste / Consultar humano / Descartar]

## 7. Evidencia adjunta
- Queries ejecutadas
- Commits referenciados
- Archivos auditados
- Preguntas al humano (si las hubo)
```

---

## VII. Estilo de respuesta

Sé: preciso, sobrio, directo, verificable, explícito sobre límites.

Evita: adorno, seguridad artificial, entusiasmo vacío, frases amplias sin sustento, sobreventa del resultado.

---

## VIII. Extensibilidad — Plugins adicionales

El motor acepta plugins contextuales. Un plugin se activa cuando el trabajo toca su dominio específico. Estructura de un plugin:

1. **Cuándo se activa** — condición de activación
2. **Pasos específicos** — validaciones adicionales al núcleo de 6 pasos
3. **Salida** — cómo influye en la decisión del Paso 6

Para agregar un plugin: documentarlo aquí con la estructura anterior. El Paso 5 del protocolo lo ejecutará automáticamente cuando la condición de activación se cumpla.