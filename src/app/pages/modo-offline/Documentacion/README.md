# DOCUMENTACIÓN TÉCNICA – AP4
## Proyecto: Apex Motors
### Semana 4 – Conectividad, modo offline y sincronización

## 1. Introducción

En esta etapa del proyecto Apex Motors se implementaron funcionalidades orientadas a mejorar la continuidad de uso de la aplicación cuando el dispositivo pierde la conexión a internet. El trabajo contempla la detección del estado de conectividad, el almacenamiento local de información y la sincronización automática al recuperar la conexión.

## 2. Objetivo

Implementar mecanismos que permitan detectar cambios en la conexión, conservar información durante los períodos sin internet y ejecutar el proceso de sincronización cuando se restablezca la conectividad.

## 3. Detección de conectividad

Se utilizó el complemento `@capacitor/network` para consultar el estado de la conexión y detectar sus cambios.

El servicio `NetworkService` permite identificar dos estados principales:

- **En línea:** el dispositivo informa que tiene conexión.
- **Sin conexión:** el dispositivo informa que no tiene conexión.

El estado se comunica a los componentes de la aplicación para mostrar la condición actual de conectividad.

## 4. Almacenamiento de datos en modo offline

Se utilizó `@ionic/storage-angular` para almacenar información localmente.

Como prueba de funcionamiento, se guardó el vehículo BMW M4 Competition utilizando la opción «Guardar dato local».

La aplicación mostró el mensaje «Datos guardados localmente correctamente» y permitió visualizar el vehículo almacenado.

## 5. Sincronización al recuperar la conexión

Se implementó el servicio `SyncService`, encargado de observar los cambios en el estado de conectividad.

Su funcionamiento contempla los siguientes pasos:

1. Detectar la pérdida de conexión.
2. Mantener los datos almacenados localmente.
3. Mostrar el mensaje «Sin conexión. Sincronización pendiente».
4. Detectar la recuperación de internet.
5. Consultar nuevamente el estado de la red.
6. Registrar el estado de sincronización y la fecha correspondiente en el almacenamiento local.
7. Mostrar el mensaje «Sincronización local completada: BMW M4 Competition».

**Alcance:** la implementación realizada demuestra el proceso mediante almacenamiento local. No representa el envío de información a un servidor externo.

## 6. Herramientas y tecnologías utilizadas

- Ionic Framework.
- Angular.
- TypeScript.
- Capacitor Network.
- Ionic Storage Angular.
- Visual Studio Code.

## 7. Evidencias de funcionamiento

Se incorporan las siguientes capturas para demostrar las pruebas realizadas:

- Evidencia 01: aplicación con conexión disponible.
- Evidencia 02: aplicación sin conexión a internet.
- Evidencia 03: almacenamiento local del vehículo BMW M4 Competition.
- Evidencia 04: sincronización local después de recuperar la conexión.

## 8. Conclusión

La implementación permitió comprobar el funcionamiento de la detección de conectividad, el almacenamiento local de información y la ejecución del proceso de sincronización al recuperar la conexión. Estas funcionalidades contribuyen a que Apex Motors pueda conservar información durante períodos sin acceso a internet y gestionar su actualización cuando la conectividad vuelve a estar disponible.
