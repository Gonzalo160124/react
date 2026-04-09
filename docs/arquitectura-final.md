# Arquitectura final – Proyecto React + TypeScript

## Introducción
Este proyecto demuestra cómo TypeScript elimina categorías enteras de
errores en tiempo de ejecución que serían imposibles de detectar con
JavaScript estándar.

## Genéricos
El componente `DataTable<T>` acepta cualquier tipo de entidad sin
perder la seguridad de tipos. En JavaScript puro, este componente
recibiría arrays de `any`, permitiendo acceder a propiedades
inexistentes sin ningún aviso. Con TypeScript, si pasas una columna
con una clave que no existe en la entidad, el compilador lo detecta
antes de ejecutar el código.

## Uniones Discriminadas
`EstadoMatricula` modela tres estados reales del sistema. En JavaScript
se modelaría con un objeto con propiedades opcionales, lo que permitiría
acceder a `asignaturas` aunque el estado fuera `SUSPENDIDA`. TypeScript
garantiza que solo accedemos a las propiedades correctas en cada estado.

## Tipo `never` y análisis exhaustivo
El bloque `default` de `generarReporte` asigna el valor no manejado a
una variable de tipo `never`. Si en el futuro se añade un nuevo estado
a `EstadoMatricula`, el compilador lanzará un error en tiempo de
compilación, obligando al desarrollador a manejar el nuevo caso antes
de que llegue a producción.

## Tipos de utilidad
`Partial<T>` se usa en el estado de edición de `DataTable`. Esto permite
que el usuario edite una fila sin necesidad de tener todos los campos
rellenados, algo que con JavaScript requeriría comprobaciones manuales
en cada campo.

## Conclusión
TypeScript no añade sobrecarga en tiempo de ejecución ya que los tipos
desaparecen al compilar. Sin embargo, durante el desarrollo actúa como
una red de seguridad que detecta errores lógicos, propiedades
inexistentes y estados no manejados antes de que lleguen al usuario.