
# Diagrama de Flujo – Sincronización de Apex Motors (AP4)

## Descripción

Este diagrama representa el funcionamiento de la detección de conectividad, el almacenamiento local de datos y la sincronización cuando se recupera la conexión a internet.

## Diagrama de flujo

```mermaid
flowchart TD
    A([Inicio de la aplicación]) --> B[Iniciar monitoreo de red]
    B --> C{¿Hay conexión a internet?}

    C -- No --> D[Mostrar Sin conexión]
    D --> E[Guardar datos en Ionic Storage]
    E --> F[Marcar sincronización como pendiente]
    F --> G{¿Se recuperó la conexión?}
    G -- No --> F
    G -- Sí --> H[Verificar conexión nuevamente]

    C -- Sí --> H
    H --> I{¿La conexión está disponible?}
    I -- No --> D
    I -- Sí --> J[Consultar datos guardados]
    J --> K{¿Existen datos guardados?}
    K -- No --> L[Esperar nuevos datos o cambios]
    K -- Sí --> M[Actualizar estado a Sincronizado]
    M --> N[Registrar fecha de sincronización]
    N --> O[Mostrar mensaje de sincronización completada]
    O --> L
```

## Explicación

1. **Inicio:** se inicia Apex Motors y el monitoreo de red.
2. **Detección:** se comprueba si existe conexión a internet.
3. **Modo offline:** si no hay conexión, los datos se guardan localmente mediante Ionic Storage.
4. **Pendiente:** los datos quedan identificados como pendientes de sincronización.
5. **Recuperación:** cuando vuelve la conexión, se verifica nuevamente el estado de la red.
6. **Sincronización:** se consultan los datos guardados y se actualiza su estado.
7. **Confirmación:** se registra la fecha y se muestra el mensaje de sincronización completada.

## Resultado esperado

La aplicación conserva los datos durante la falta de conexión y actualiza su estado cuando se recupera internet. En esta versión, la sincronización se realiza como una demostración local mediante Ionic Storage, sin envío de información a un servidor externo.

