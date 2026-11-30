## MODIFIED Requirements

### Requirement: Un oficio de calificación por calificador

El sistema SHALL pedir las calificaciones en dos tarjetas separadas, "Oficio del primer calificador" y "Oficio del segundo calificador", cada una con un solo archivo, indicando que cada calificador consigna su nota en un oficio o memorando propio. SHALL exigir las dos en el resultado de la designación de calificadores de Proyecto y de Artículo, en el resultado de la recalificación del Proyecto y en el certificado de aptitud legal. Responsables: calificadores (emiten), estudiante (registra). Fuente: `UT-17`, `UT-21` y los oficios Quipux de consignación aportados por el estudiante.

#### Scenario: Sin oficios

- **WHEN** el estudiante abre el resultado de la designación sin archivos
- **THEN** ve las dos tarjetas en "Pendiente", cada una con su botón "Subir archivo", y el trámite lista "Adjuntar: Oficio del primer calificador" y "Adjuntar: Oficio del segundo calificador".

#### Scenario: Un solo oficio

- **WHEN** el estudiante adjunta con firmas solo el oficio del primer calificador
- **THEN** su tarjeta muestra "Listo", la del segundo sigue "Pendiente" y el trámite lista solo "Adjuntar: Oficio del segundo calificador".

#### Scenario: Dos oficios

- **WHEN** el estudiante adjunta los dos oficios con firmas
- **THEN** las dos tarjetas muestran "Listo" y ninguna aparece como faltante.

#### Scenario: Oficio sin firma confirmada

- **WHEN** un oficio está adjunto sin las firmas confirmadas
- **THEN** su tarjeta muestra "Confirmar firma".

#### Scenario: Expediente con dos oficios en una tarjeta

- **WHEN** un expediente o respaldo tiene dos oficios en la tarjeta anterior "Oficios de calificación"
- **THEN** tras migrar, el más antiguo queda en "Oficio del primer calificador", el otro en "Oficio del segundo calificador" y los trámites que los usaban siguen completos.
