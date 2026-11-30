## MODIFIED Requirements

### Requirement: Mapa del proceso por etapas

El sistema SHALL mostrar el mapa del proceso con una fila por etapa que aplica a la modalidad (Trabajo de titulación, Calificadores, Biblioteca, Sustentación y título), numeradas en orden y con su avance. Dentro de cada fila SHALL mostrar los pasos en orden con una flecha cuando un paso depende del anterior, SHALL NOT dibujar flechas entre etapas y SHALL indicar en el paso "Necesita: …" las dependencias pendientes de otras etapas.

#### Scenario: Paso bloqueado por otra etapa

- **WHEN** un estudiante de Proyecto abre Mi proceso sin la calificación completada
- **THEN** "Biblioteca: aval inicial" aparece en la fila Biblioteca con "Necesita: Designación y calificación".
