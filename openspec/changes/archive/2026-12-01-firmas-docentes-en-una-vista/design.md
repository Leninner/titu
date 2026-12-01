## Decisions

- **Un solo paso.** Un trámite que reúne firmas no tiene nada que enviar: `taskSteps` devuelve solo "Resultado" y la vista une la lista de firmas con la carga del archivo.
- **Las marcas se guardan al instante**, como las cargas de archivos, para que cerrar el modal no pierda nada.
- **Subir el archivo no marca las firmas.** Son hechos distintos; "Marcar todas" lo resuelve en un clic.
- **El orden se muestra, no se impone.** La lista resalta la firma que sigue, pero deja marcar cualquiera para corregir registros.
- **Nombre del Decano fijo en el catálogo** (`authorities.ts`). El destinatario se repone cada vez que se abre un oficio al Decano, por indicación del estudiante.
- **El correo vuelve a decanato.fisei@uta.edu.ec**, por indicación del estudiante, con su texto literal y la firma del nombre corto del perfil.
