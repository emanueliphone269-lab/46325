# Trabajo Práctico: Analizador Léxico, Sintáctico y Traductor (ANTLR4 + JavaScript)

## Datos del Alumno
- **Legajo:** 46325
- **Materia:** Sintaxis y Semántica de Lenguajes (SSL)
- **Gramática Asignada:** Tema39568_10

---

## Contenido del Repositorio
El repositorio está organizado con los siguientes archivos obligatorios para la entrega:
1. `TP-ANALIZADOR/`: Carpeta raíz con el proyecto de Node.js desarrollado en VS Code.
2. `gramatica_asignada.txt`: Archivo en la raíz con las reglas de la gramática en texto plano, tal cual lo dio la cátedra.
3. `examples/`: Carpeta con los 4 archivos de prueba (2 válidos y 2 inválidos):
   - `valido_1.txt` / `valido_2.txt`
   - `invalido_1.txt` / `invalido_2.txt`
4. `README.md`: Este instructivo de uso.

---

## Instrucciones de Ejecución

El proyecto usa la herramienta CLI de ANTLR4 mediante Java para generar los archivos de compilación de JavaScript de forma local.

### 1. Requisitos
Es necesario tener instalado **Node.js** y **Java** (JRE) configurados en el sistema.

### 2. Generar el Parser y el Lexer
Antes de correr el programa por primera vez, hay que compilar la gramática. Para esto, abrí la terminal en la raíz del proyecto y corré el siguiente comando:

```bash
java -jar antlr-4.13.2-complete.jar -Dlanguage=JavaScript -visitor -o grammar/generated grammar/Tema39568_10.g4
```

### 3. Cómo probar un ejemplo (Paso a paso)
Para verificar el funcionamiento del analizador con el caso de prueba `examples/valido_1.txt`:

1. Abrí `examples/valido_1.txt` y copiá su contenido:
   ```text
   do {
       puts("Hola Emanuel");
       break;
   } while (1);
   ```
2. Pegá este código adentro del archivo **`input.txt`** (ubicado en la raíz del proyecto) y guardá los cambios con `Ctrl + S`.
3. En la terminal de VS Code, ejecutá el script principal con Node:
   ```bash
   node index.js
   ```

### 4. Salida esperada en Consola
Al ejecutar el comando, el programa procesa el archivo de entrada y muestra los siguientes resultados en el orden solicitado por la materia:

- **Código Fuente de Entrada:** Muestra el texto original que se leyó desde `input.txt`.
- **Tabla de Tokens (Análisis Léxico):** Detalla cada lexema reconocido con su respectivo token (por ejemplo: `[Texto: "do" | Tipo: DO]`, `[Texto: "break" | Tipo: BREAK]`).
- **Resultado del Análisis Sintáctico:** Si el código es correcto, muestra el mensaje `✅ ANÁLISIS SINTÁCTICO EXITOSO`. 
- **Árbol Sintáctico:** Imprime el árbol de análisis sintáctico concreto en formato de texto anidado.
- **Traducción (Interpretación):** Muestra la traducción limpia del código a JavaScript nativo (reemplazando `puts` por `console.log`). El resultado final se guarda automáticamente en el archivo `output.js`.

*(Nota: Para probar el manejo de errores, se puede hacer el mismo proceso copiando el contenido de `examples/invalido_1.txt` en el archivo `input.txt`. Al ejecutar `node index.js`, el analizador rechazará la entrada y marcará en la consola la línea exacta, columna y el motivo del error léxico o sintáctico).*