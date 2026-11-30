## Context

`gradeReports` es un requisito de la categoría `notas` con `requiredFiles: 2`. La tarjeta y `fileGap` cuentan archivos de esa categoría.

## Decisions

- **Dos categorías, una por calificador.** `notas` pasa a ser el oficio del primer calificador y se agrega `notas-2` para el segundo. Cada tarjeta es un requisito normal de un archivo, así que no hace falta lógica propia en la tarjeta. Dos requisitos sobre la misma categoría se darían por cumplidos con el mismo archivo.
- **Migración por antigüedad.** En la base local (versión 7) y al restaurar un respaldo, el segundo documento más antiguo de `notas` pasa a `notas-2`. Los trámites guardan ids de versión, no categorías, así que siguen completos. Si ya existe un documento en `notas-2`, no se toca nada.
- **Se elimina `requiredFiles` y `fileOwner`.** Quedan sin uso; `notas` deja de ser una categoría de varios archivos.

## Risks

- La migración no sabe qué calificador firmó cada oficio: asigna por orden de subida. Si quedaron al revés, el estudiante reemplaza los archivos.
