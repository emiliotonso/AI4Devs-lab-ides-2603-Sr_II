# Primer Prompt:

## Sonnet 4.6 en Cursor

/meta-prompt Esta es la historia de usuario que hay que trabajar:

Añadir Candidato al Sistema
Como reclutador,
Quiero tener la capacidad de añadir candidatos al sistema ATS,
Para que pueda gestionar sus datos y procesos de selección de manera eficiente.

Criterios de Aceptación:

Accesibilidad de la función: Debe haber un botón o enlace claramente visible para añadir un nuevo candidato desde la página principal del dashboard del reclutador.

Formulario de ingreso de datos: Al seleccionar la opción de añadir candidato, se debe presentar un formulario que incluya los campos necesarios para capturar la información del candidato como nombre, apellido, correo electrónico, teléfono, dirección, educación y experiencia laboral.

Validación de datos: El formulario debe validar los datos ingresados para asegurar que son completos y correctos. Por ejemplo, el correo electrónico debe tener un formato válido y los campos obligatorios no deben estar vacíos.

Carga de documentos: El reclutador debe tener la opción de cargar el CV del candidato en formato PDF o DOCX.

Confirmación de añadido: Una vez completado el formulario y enviada la información, debe aparecer un mensaje de confirmación indicando que el candidato ha sido añadido exitosamente al sistema.

Errores y manejo de excepciones: En caso de error (por ejemplo, fallo en la conexión con el servidor), el sistema debe mostrar un mensaje adecuado al usuario para informarle del problema.

Accesibilidad y compatibilidad: La funcionalidad debe ser accesible y compatible con diferentes dispositivos y navegadores web.

Notas:

La interfaz debe ser intuitiva y fácil de usar para minimizar el tiempo de entrenamiento necesario para los nuevos reclutadores.

Considerar la posibilidad de integrar funcionalidades de autocompletado para los campos de educación y experiencia laboral, basados en datos preexistentes en el sistema.

creemos una Tareas Técnicas por cada uno de estos items:

1- Implementar la interfaz de usuario para el formulario de añadir candidato.
2- Desarrollar el backend necesario para procesar la información ingresada en el formulario.
3- Asegurar la seguridad y privacidad de los datos del candidato.

# Segundo Prompt:

## Sonnet 4.6 en Claude Code

Eres un Tech Lead trabajando bajo la metodología de SDD. Tenemos esta US:

Añadir Candidato al Sistema
Como reclutador,
Quiero tener la capacidad de añadir candidatos al sistema ATS,
Para que pueda gestionar sus datos y procesos de selección de manera eficiente.

Criterios de Aceptación:

Accesibilidad de la función: Debe haber un botón o enlace claramente visible para añadir un nuevo candidato desde la página principal del dashboard del reclutador.

Formulario de ingreso de datos: Al seleccionar la opción de añadir candidato, se debe presentar un formulario que incluya los campos necesarios para capturar la información del candidato como nombre, apellido, correo electrónico, teléfono, dirección, educación y experiencia laboral.

Validación de datos: El formulario debe validar los datos ingresados para asegurar que son completos y correctos. Por ejemplo, el correo electrónico debe tener un formato válido y los campos obligatorios no deben estar vacíos.

Carga de documentos: El reclutador debe tener la opción de cargar el CV del candidato en formato PDF o DOCX.

Confirmación de añadido: Una vez completado el formulario y enviada la información, debe aparecer un mensaje de confirmación indicando que el candidato ha sido añadido exitosamente al sistema.

Errores y manejo de excepciones: En caso de error (por ejemplo, fallo en la conexión con el servidor), el sistema debe mostrar un mensaje adecuado al usuario para informarle del problema.

Accesibilidad y compatibilidad: La funcionalidad debe ser accesible y compatible con diferentes dispositivos y navegadores web.

Notas:

La interfaz debe ser intuitiva y fácil de usar para minimizar el tiempo de entrenamiento necesario para los nuevos reclutadores.

Considerar la posibilidad de integrar funcionalidades de autocompletado para los campos de educación y experiencia laboral, basados en datos preexistentes en el sistema.

Tareas Técnicas:

Implementar la interfaz de usuario para el formulario de añadir candidato.

Desarrollar el backend necesario para procesar la información ingresada en el formulario.

Asegurar la seguridad y privacidad de los datos del candidato.

y dentro del proyecto tenemos la carpeta /docs con las task. Debemos desmenuzar las tareas en tareas mas chicas. 

Caca task debe tener 10 puntos como máximo. Debemos separarlas en tareas mas atómicas y que cada una de ellas dea autónoma y congruente.

# Tercer Prompt:

## Sonnet 4.6 en Claude Code

crea un archivo por cada tarea, siguiendo estas instrucciones:
* el nombre de cada tarea es task-x donde x es el numero de prioridad de la tarea
* la prioridad es de tarea mas importante para el sistema a la menos importante
* cada tarea debe indicar de que tareas depende. Esto quiere decir que debe saber cual es la tarea que debe finalizar para poder comenzar y al finalizar la misma cuales son las tareas que deben comenzarse luego.

# Cuarto Prompt:

## Sonnet 4.6 en Claude Code

Ahora comencemos a ejecutar una a una las tareas. Vamos a considerar una tarea finalizada cuando:
* definamos los test para probar la funcionalidad desarrollada, los desarrollemos y estos pasan. Debemos considerar test unitarios, de integración cuando corresponda y e2e
* por cada error que encontremos y debamos solucionar, debemos modificar la tarea para que la documentación siempre actualizada, actualizar los tests y volver a probar
* también debemos actualizar la US con el historial de cambios, para que siempre contemos con la ultima version de la US.
Hazme todas las preguntas que consideres necesarias antes de comenzar con la ejecución del desarrollo.

### Preguntas que me hizo la AI:

Tests
1. Backend — tests de integración
¿Los tests de integración deben conectarse a una base de datos PostgreSQL real (Docker) o usar una base de datos SQLite en memoria para los tests? Conectarse a la BD real es más fiel pero requiere que Docker esté corriendo en CI.

2. E2E
¿Qué framework preferís para e2e: Cypress o Playwright? ¿O no se requiere e2e por ahora y solo unit + integración?

3. Cobertura mínima
¿Hay un umbral de cobertura requerido (ej: 80%), o simplemente "los tests que cubran los criterios de aceptación de cada tarea"?

4. Tests negativos
¿Los tests deben cubrir también los casos de error (email duplicado, archivo con tipo incorrecto, campos requeridos vacíos), o solo el happy path?

Entorno
5. Docker
¿Tenés Docker corriendo ahora mismo con docker-compose up -d? ¿Puedo ejecutar comandos de base de datos y migraciones directamente?

6. Dependencias
¿Están instalados los node_modules en backend y frontend, o debo correr npm install como parte de cada tarea?

Documentación
7. US con historial de cambios
¿Dónde debe vivir ese documento? ¿Propongo docs/US-001-add-candidate.md con una sección ## Changelog al final?

8. Actualización de tareas
Cuando encuentre un error y lo solucione, ¿actualizo el archivo task-x.md correspondiente (ej: agrego una sección ## Problemas encontrados y soluciones) o prefieren un formato distinto?

Proceso
9. Orden de ejecución
¿Ejecutamos estrictamente task-1 → task-2 → ... → task-15 (esperando tu aprobación entre tarea y tarea), o queres que avance al siguiente tan pronto como los tests pasen?

10. Commits
¿Hago un commit por tarea al finalizar, o agrupamos varios?

### Respuestas

1. Backend — tests de integración: con sql lite esta bien
2. E2E: Playwright para el front, supertest para el back
3. Cobertura mínima: debemos crubir todos los casos criticos y reglas de negocio
4. Tests negativos: debemos cubrir todas las posibilidades
5. Docker: si puedes, solo en la instancia en la que corre el proyecto
6. Dependencias: el npm install inicial ya fue corrido
7. US con historial de cambios: sigamos con tu propuesta
8. Actualización de tareas: sigamos con tu propuesta
9. Orden de ejecución: tan pronto los criterios de aceptación planteados pasen, pasa a la siguiente tarea:
10. Commits: un commit por cada tarea

Como nota importante, sigue todas las buenas prácticas de arquitecturas planteadas. Si tienes dudas sobre esto preguntame todo lo necesario

# Quinto Prompt:

## Sonnet 4.6 en Claude Code

Al hacer pruebas manuales en la carga de un formulario me falla la conexción al back. Esto me lleva a varias preguntas:

el api tiene test e2e?
el front tiene test de integración con el api?
el front tiene tests e2e?
debemos agregar todos los test necesarios para garantizar la robustez del software
tembien debemos generar una interfaz accesible, multiplataforma e intuitiva

# Sexto Prompt:

## Sonnet 4.6 en Claude Code

Con todo lo desarrollado en estos últimos commit, actualicemos la documentación. Recordá que la documentación inicial y toda las actualizaciones deben permitir poder ejecutar nuevamente los prompts y obtener como resultado el estado actual del proyecto.
