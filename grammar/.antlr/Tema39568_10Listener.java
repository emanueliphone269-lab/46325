// Generated from c:/Users/emanu/OneDrive/Desktop/TP-Analizador/grammar/Tema39568_10.g4 by ANTLR 4.13.1
import org.antlr.v4.runtime.tree.ParseTreeListener;

/**
 * This interface defines a complete listener for a parse tree produced by
 * {@link Tema39568_10Parser}.
 */
public interface Tema39568_10Listener extends ParseTreeListener {
	/**
	 * Enter a parse tree produced by {@link Tema39568_10Parser#programa}.
	 * @param ctx the parse tree
	 */
	void enterPrograma(Tema39568_10Parser.ProgramaContext ctx);
	/**
	 * Exit a parse tree produced by {@link Tema39568_10Parser#programa}.
	 * @param ctx the parse tree
	 */
	void exitPrograma(Tema39568_10Parser.ProgramaContext ctx);
	/**
	 * Enter a parse tree produced by {@link Tema39568_10Parser#instrucciones}.
	 * @param ctx the parse tree
	 */
	void enterInstrucciones(Tema39568_10Parser.InstruccionesContext ctx);
	/**
	 * Exit a parse tree produced by {@link Tema39568_10Parser#instrucciones}.
	 * @param ctx the parse tree
	 */
	void exitInstrucciones(Tema39568_10Parser.InstruccionesContext ctx);
	/**
	 * Enter a parse tree produced by {@link Tema39568_10Parser#instruccion}.
	 * @param ctx the parse tree
	 */
	void enterInstruccion(Tema39568_10Parser.InstruccionContext ctx);
	/**
	 * Exit a parse tree produced by {@link Tema39568_10Parser#instruccion}.
	 * @param ctx the parse tree
	 */
	void exitInstruccion(Tema39568_10Parser.InstruccionContext ctx);
	/**
	 * Enter a parse tree produced by {@link Tema39568_10Parser#bucle}.
	 * @param ctx the parse tree
	 */
	void enterBucle(Tema39568_10Parser.BucleContext ctx);
	/**
	 * Exit a parse tree produced by {@link Tema39568_10Parser#bucle}.
	 * @param ctx the parse tree
	 */
	void exitBucle(Tema39568_10Parser.BucleContext ctx);
	/**
	 * Enter a parse tree produced by {@link Tema39568_10Parser#sentencia}.
	 * @param ctx the parse tree
	 */
	void enterSentencia(Tema39568_10Parser.SentenciaContext ctx);
	/**
	 * Exit a parse tree produced by {@link Tema39568_10Parser#sentencia}.
	 * @param ctx the parse tree
	 */
	void exitSentencia(Tema39568_10Parser.SentenciaContext ctx);
	/**
	 * Enter a parse tree produced by {@link Tema39568_10Parser#salida}.
	 * @param ctx the parse tree
	 */
	void enterSalida(Tema39568_10Parser.SalidaContext ctx);
	/**
	 * Exit a parse tree produced by {@link Tema39568_10Parser#salida}.
	 * @param ctx the parse tree
	 */
	void exitSalida(Tema39568_10Parser.SalidaContext ctx);
	/**
	 * Enter a parse tree produced by {@link Tema39568_10Parser#terminar}.
	 * @param ctx the parse tree
	 */
	void enterTerminar(Tema39568_10Parser.TerminarContext ctx);
	/**
	 * Exit a parse tree produced by {@link Tema39568_10Parser#terminar}.
	 * @param ctx the parse tree
	 */
	void exitTerminar(Tema39568_10Parser.TerminarContext ctx);
	/**
	 * Enter a parse tree produced by {@link Tema39568_10Parser#condicion}.
	 * @param ctx the parse tree
	 */
	void enterCondicion(Tema39568_10Parser.CondicionContext ctx);
	/**
	 * Exit a parse tree produced by {@link Tema39568_10Parser#condicion}.
	 * @param ctx the parse tree
	 */
	void exitCondicion(Tema39568_10Parser.CondicionContext ctx);
}