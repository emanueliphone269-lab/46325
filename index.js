import fs from 'fs';
import antlr4 from 'antlr4';
import Tema39568_10Lexer from './grammar/generated/Tema39568_10Lexer.js';
import Tema39568_10Parser from './grammar/generated/Tema39568_10Parser.js';
import Tema39568_10Visitor from './grammar/generated/Tema39568_10Visitor.js';

// =========================================================================
// 1. MANEJO DE ERRORES PERSONALIZADO
// =========================================================================
class EscuchadorErrores extends antlr4.error.ErrorListener {
    constructor() {
        super();
        this.errores = [];
    }
    syntaxError(recognizer, offendingSymbol, line, column, msg, e) {
        this.errores.push(`❌ [Error Sintáctico/Léxico] Línea ${line}:${column} -> ${msg}`);
    }
}

// =========================================================================
// 2. TRADUCTOR A JAVASCRIPT (VISITOR)
// =========================================================================
class TraductorJS extends Tema39568_10Visitor {
    visitPrograma(ctx) {
        return this.visit(ctx.instrucciones());
    }

    visitInstrucciones(ctx) {
        return ctx.instruccion().map(inst => this.visit(inst)).join('\n\n');
    }

    visitInstruccion(ctx) {
        return this.visit(ctx.bucle());
    }

    visitBucle(ctx) {
        // Estructura original: do { sentencia } while (condicion);
        const sentenciaTraducida = this.visit(ctx.sentencia());
        const condicionTraducida = this.visit(ctx.condicion());
        
        return `do {\n${sentenciaTraducida}\n} while (${condicionTraducida});`;
    }

    visitSentencia(ctx) {
        let codigo = '';
        for (let i = 0; i < ctx.getChildCount(); i++) {
            codigo += '    ' + this.visit(ctx.getChild(i)) + '\n';
        }
        return codigo.trimEnd();
    }

    visitSalida(ctx) {
        // Traduce puts("texto"); a console.log("texto");
        const cadena = ctx.CADENA().getText();
        return `console.log(${cadena});`;
    }

    visitTerminar(ctx) {
        // Traduce break; a break;
        return 'break;';
    }

    visitCondicion(ctx) {
        return ctx.getText();
    }
}

// =========================================================================
// 3. PROCESO PRINCIPAL
// =========================================================================
function ejecutar() {
    const archivoEntrada = './input.txt';

    // Verificar que exista el archivo de entrada
    if (!fs.existsSync(archivoEntrada)) {
        console.error(`Error: No se encuentra el archivo '${archivoEntrada}'`);
        return;
    }

    const input = fs.readFileSync(archivoEntrada, 'utf-8');
    console.log('=== CÓDIGO FUENTE DE ENTRADA ===');
    console.log(input);
    console.log('================================\n');

    // Inicializar los flujos de ANTLR
    const chars = new antlr4.InputStream(input);
    const lexer = new Tema39568_10Lexer(chars);
    const tokens = new antlr4.CommonTokenStream(lexer);
    const parser = new Tema39568_10Parser(tokens);

    // Conectar nuestro manejador de errores personalizado
    const escuchadorErrores = new EscuchadorErrores();
    parser.removeErrorListeners();
    parser.addErrorListener(escuchadorErrores);

    // --- TABLA DE TOKENS ---
    console.log('=== TABLA DE TOKENS DETECTADOS ===');
    tokens.fill();
    tokens.tokens.forEach(token => {
        if (token.type !== -1) { // Ignorar el token de fin de archivo (EOF)
            const nombreToken = lexer.constructor.symbolicNames[token.type] || token.type;
            console.log(`[Texto: "${token.text}" | Tipo: ${nombreToken} | Línea: ${token.line}]`);
        }
    });
    console.log('==================================\n');

    // Construir el Árbol Sintáctico desde la regla raíz 'programa'
    const tree = parser.programa();

    // Comprobar si hubo errores en la entrada
    if (escuchadorErrores.errores.length > 0) {
        console.log('❌ ANÁLISIS RECHAZADO: Se encontraron errores.');
        escuchadorErrores.errores.forEach(err => console.error(err));
        return;
    }

    console.log('✅ ANÁLISIS SINTÁCTICO EXITOSO (Gramática válida)\n');
    
    // --- ÁRBOL SINTÁCTICO (Visualización textual) ---
    console.log('=== ÁRBOL SINTÁCTICO ===');
    console.log(tree.toStringTree(parser.ruleNames));
    console.log('========================\n');

    // --- TRADUCCIÓN ---
    console.log('=== TRADUCCIÓN GENERADA (JavaScript) ===');
    const traductor = new TraductorJS();
    const codigoTraducido = traductor.visit(tree);
    console.log(codigoTraducido);
    console.log('========================================\n');
    
    // Guardar el resultado en un archivo nuevo
    fs.writeFileSync('./output.js', codigoTraducido, 'utf-8');
    console.log('👉 Archivo "output.js" creado con la traducción.');
}

ejecutar();