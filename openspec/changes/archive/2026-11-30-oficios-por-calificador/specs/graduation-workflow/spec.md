## ADDED Requirements

### Requirement: Un oficio de calificación por calificador

El sistema SHALL pedir las calificaciones como "Oficios de calificación", indicando que cada uno de los dos calificadores consigna su nota en un oficio o memorando propio, y SHALL exigir dos archivos en el resultado de la designación de calificadores de Proyecto y de Artículo, en el resultado de la recalificación del Proyecto y en el certificado de aptitud legal. Responsables: calificadores (emiten), estudiante (registra). Fuente: `UT-17`, `UT-21` y los oficios Quipux de consignación aportados por el estudiante.

#### Scenario: Sin oficios

- **WHEN** el estudiante abre el requisito sin archivos
- **THEN** la tarjeta muestra "0 de 2" y el botón "Subir 2 archivos" con la ayuda "Uno por calificador", y el trámite lista "Faltan 2 de 2: Oficios de calificación".

#### Scenario: Un solo oficio

- **WHEN** el estudiante adjunta un solo oficio de calificación con firmas
- **THEN** la tarjeta muestra "1 de 2", ofrece "Agregar el que falta" y el trámite lista "Falta 1 de 2: Oficios de calificación".

#### Scenario: Dos oficios

- **WHEN** el estudiante adjunta los dos oficios de calificación con firmas
- **THEN** la tarjeta muestra "Listo" y el requisito deja de aparecer como faltante.

#### Scenario: Oficio sin firma confirmada

- **WHEN** hay dos oficios adjuntos y uno no tiene las firmas confirmadas
- **THEN** la tarjeta muestra "Confirmar firma".
