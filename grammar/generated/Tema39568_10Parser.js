// Generated from grammar/Tema39568_10.g4 by ANTLR 4.13.2
// jshint ignore: start
import antlr4 from 'antlr4';
import Tema39568_10Listener from './Tema39568_10Listener.js';
import Tema39568_10Visitor from './Tema39568_10Visitor.js';

const serializedATN = [4,1,13,55,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,
2,5,7,5,2,6,7,6,2,7,7,7,1,0,1,0,1,0,1,1,4,1,21,8,1,11,1,12,1,22,1,2,1,2,
1,3,1,3,1,3,1,3,1,3,1,3,1,3,1,3,1,3,1,3,1,4,1,4,1,4,1,4,1,4,3,4,42,8,4,1,
5,1,5,1,5,1,5,1,5,1,5,1,6,1,6,1,6,1,7,1,7,1,7,0,0,8,0,2,4,6,8,10,12,14,0,
1,1,0,5,6,49,0,16,1,0,0,0,2,20,1,0,0,0,4,24,1,0,0,0,6,26,1,0,0,0,8,41,1,
0,0,0,10,43,1,0,0,0,12,49,1,0,0,0,14,52,1,0,0,0,16,17,3,2,1,0,17,18,5,0,
0,1,18,1,1,0,0,0,19,21,3,4,2,0,20,19,1,0,0,0,21,22,1,0,0,0,22,20,1,0,0,0,
22,23,1,0,0,0,23,3,1,0,0,0,24,25,3,6,3,0,25,5,1,0,0,0,26,27,5,1,0,0,27,28,
5,9,0,0,28,29,3,8,4,0,29,30,5,10,0,0,30,31,5,2,0,0,31,32,5,7,0,0,32,33,3,
14,7,0,33,34,5,8,0,0,34,35,5,11,0,0,35,7,1,0,0,0,36,42,3,10,5,0,37,38,3,
10,5,0,38,39,3,8,4,0,39,42,1,0,0,0,40,42,3,12,6,0,41,36,1,0,0,0,41,37,1,
0,0,0,41,40,1,0,0,0,42,9,1,0,0,0,43,44,5,3,0,0,44,45,5,7,0,0,45,46,5,12,
0,0,46,47,5,8,0,0,47,48,5,11,0,0,48,11,1,0,0,0,49,50,5,4,0,0,50,51,5,11,
0,0,51,13,1,0,0,0,52,53,7,0,0,0,53,15,1,0,0,0,2,22,41];


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

const sharedContextCache = new antlr4.atn.PredictionContextCache();

export default class Tema39568_10Parser extends antlr4.Parser {

    static grammarFileName = "Tema39568_10.g4";
    static literalNames = [ null, "'do'", "'while'", "'puts'", "'break'", 
                            "'0'", "'1'", "'('", "')'", "'{'", "'}'", "';'" ];
    static symbolicNames = [ null, "DO", "WHILE", "PUTS", "BREAK", "CERO", 
                             "UNO", "LPAREN", "RPAREN", "LBRACE", "RBRACE", 
                             "SEMI", "CADENA", "WS" ];
    static ruleNames = [ "programa", "instrucciones", "instruccion", "bucle", 
                         "sentencia", "salida", "terminar", "condicion" ];

    constructor(input) {
        super(input);
        this._interp = new antlr4.atn.ParserATNSimulator(this, atn, decisionsToDFA, sharedContextCache);
        this.ruleNames = Tema39568_10Parser.ruleNames;
        this.literalNames = Tema39568_10Parser.literalNames;
        this.symbolicNames = Tema39568_10Parser.symbolicNames;
    }



	programa() {
	    let localctx = new ProgramaContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 0, Tema39568_10Parser.RULE_programa);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 16;
	        this.instrucciones();
	        this.state = 17;
	        this.match(Tema39568_10Parser.EOF);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	instrucciones() {
	    let localctx = new InstruccionesContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 2, Tema39568_10Parser.RULE_instrucciones);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 20; 
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        do {
	            this.state = 19;
	            this.instruccion();
	            this.state = 22; 
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        } while(_la===1);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	instruccion() {
	    let localctx = new InstruccionContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 4, Tema39568_10Parser.RULE_instruccion);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 24;
	        this.bucle();
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	bucle() {
	    let localctx = new BucleContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 6, Tema39568_10Parser.RULE_bucle);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 26;
	        this.match(Tema39568_10Parser.DO);
	        this.state = 27;
	        this.match(Tema39568_10Parser.LBRACE);
	        this.state = 28;
	        this.sentencia();
	        this.state = 29;
	        this.match(Tema39568_10Parser.RBRACE);
	        this.state = 30;
	        this.match(Tema39568_10Parser.WHILE);
	        this.state = 31;
	        this.match(Tema39568_10Parser.LPAREN);
	        this.state = 32;
	        this.condicion();
	        this.state = 33;
	        this.match(Tema39568_10Parser.RPAREN);
	        this.state = 34;
	        this.match(Tema39568_10Parser.SEMI);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	sentencia() {
	    let localctx = new SentenciaContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 8, Tema39568_10Parser.RULE_sentencia);
	    try {
	        this.state = 41;
	        this._errHandler.sync(this);
	        var la_ = this._interp.adaptivePredict(this._input,1,this._ctx);
	        switch(la_) {
	        case 1:
	            this.enterOuterAlt(localctx, 1);
	            this.state = 36;
	            this.salida();
	            break;

	        case 2:
	            this.enterOuterAlt(localctx, 2);
	            this.state = 37;
	            this.salida();
	            this.state = 38;
	            this.sentencia();
	            break;

	        case 3:
	            this.enterOuterAlt(localctx, 3);
	            this.state = 40;
	            this.terminar();
	            break;

	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	salida() {
	    let localctx = new SalidaContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 10, Tema39568_10Parser.RULE_salida);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 43;
	        this.match(Tema39568_10Parser.PUTS);
	        this.state = 44;
	        this.match(Tema39568_10Parser.LPAREN);
	        this.state = 45;
	        this.match(Tema39568_10Parser.CADENA);
	        this.state = 46;
	        this.match(Tema39568_10Parser.RPAREN);
	        this.state = 47;
	        this.match(Tema39568_10Parser.SEMI);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	terminar() {
	    let localctx = new TerminarContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 12, Tema39568_10Parser.RULE_terminar);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 49;
	        this.match(Tema39568_10Parser.BREAK);
	        this.state = 50;
	        this.match(Tema39568_10Parser.SEMI);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	condicion() {
	    let localctx = new CondicionContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 14, Tema39568_10Parser.RULE_condicion);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 52;
	        _la = this._input.LA(1);
	        if(!(_la===5 || _la===6)) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


}

Tema39568_10Parser.EOF = antlr4.Token.EOF;
Tema39568_10Parser.DO = 1;
Tema39568_10Parser.WHILE = 2;
Tema39568_10Parser.PUTS = 3;
Tema39568_10Parser.BREAK = 4;
Tema39568_10Parser.CERO = 5;
Tema39568_10Parser.UNO = 6;
Tema39568_10Parser.LPAREN = 7;
Tema39568_10Parser.RPAREN = 8;
Tema39568_10Parser.LBRACE = 9;
Tema39568_10Parser.RBRACE = 10;
Tema39568_10Parser.SEMI = 11;
Tema39568_10Parser.CADENA = 12;
Tema39568_10Parser.WS = 13;

Tema39568_10Parser.RULE_programa = 0;
Tema39568_10Parser.RULE_instrucciones = 1;
Tema39568_10Parser.RULE_instruccion = 2;
Tema39568_10Parser.RULE_bucle = 3;
Tema39568_10Parser.RULE_sentencia = 4;
Tema39568_10Parser.RULE_salida = 5;
Tema39568_10Parser.RULE_terminar = 6;
Tema39568_10Parser.RULE_condicion = 7;

class ProgramaContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = Tema39568_10Parser.RULE_programa;
    }

	instrucciones() {
	    return this.getTypedRuleContext(InstruccionesContext,0);
	};

	EOF() {
	    return this.getToken(Tema39568_10Parser.EOF, 0);
	};

	enterRule(listener) {
	    if(listener instanceof Tema39568_10Listener ) {
	        listener.enterPrograma(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof Tema39568_10Listener ) {
	        listener.exitPrograma(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof Tema39568_10Visitor ) {
	        return visitor.visitPrograma(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class InstruccionesContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = Tema39568_10Parser.RULE_instrucciones;
    }

	instruccion = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(InstruccionContext);
	    } else {
	        return this.getTypedRuleContext(InstruccionContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof Tema39568_10Listener ) {
	        listener.enterInstrucciones(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof Tema39568_10Listener ) {
	        listener.exitInstrucciones(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof Tema39568_10Visitor ) {
	        return visitor.visitInstrucciones(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class InstruccionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = Tema39568_10Parser.RULE_instruccion;
    }

	bucle() {
	    return this.getTypedRuleContext(BucleContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof Tema39568_10Listener ) {
	        listener.enterInstruccion(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof Tema39568_10Listener ) {
	        listener.exitInstruccion(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof Tema39568_10Visitor ) {
	        return visitor.visitInstruccion(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class BucleContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = Tema39568_10Parser.RULE_bucle;
    }

	DO() {
	    return this.getToken(Tema39568_10Parser.DO, 0);
	};

	LBRACE() {
	    return this.getToken(Tema39568_10Parser.LBRACE, 0);
	};

	sentencia() {
	    return this.getTypedRuleContext(SentenciaContext,0);
	};

	RBRACE() {
	    return this.getToken(Tema39568_10Parser.RBRACE, 0);
	};

	WHILE() {
	    return this.getToken(Tema39568_10Parser.WHILE, 0);
	};

	LPAREN() {
	    return this.getToken(Tema39568_10Parser.LPAREN, 0);
	};

	condicion() {
	    return this.getTypedRuleContext(CondicionContext,0);
	};

	RPAREN() {
	    return this.getToken(Tema39568_10Parser.RPAREN, 0);
	};

	SEMI() {
	    return this.getToken(Tema39568_10Parser.SEMI, 0);
	};

	enterRule(listener) {
	    if(listener instanceof Tema39568_10Listener ) {
	        listener.enterBucle(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof Tema39568_10Listener ) {
	        listener.exitBucle(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof Tema39568_10Visitor ) {
	        return visitor.visitBucle(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class SentenciaContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = Tema39568_10Parser.RULE_sentencia;
    }

	salida() {
	    return this.getTypedRuleContext(SalidaContext,0);
	};

	sentencia() {
	    return this.getTypedRuleContext(SentenciaContext,0);
	};

	terminar() {
	    return this.getTypedRuleContext(TerminarContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof Tema39568_10Listener ) {
	        listener.enterSentencia(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof Tema39568_10Listener ) {
	        listener.exitSentencia(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof Tema39568_10Visitor ) {
	        return visitor.visitSentencia(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class SalidaContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = Tema39568_10Parser.RULE_salida;
    }

	PUTS() {
	    return this.getToken(Tema39568_10Parser.PUTS, 0);
	};

	LPAREN() {
	    return this.getToken(Tema39568_10Parser.LPAREN, 0);
	};

	CADENA() {
	    return this.getToken(Tema39568_10Parser.CADENA, 0);
	};

	RPAREN() {
	    return this.getToken(Tema39568_10Parser.RPAREN, 0);
	};

	SEMI() {
	    return this.getToken(Tema39568_10Parser.SEMI, 0);
	};

	enterRule(listener) {
	    if(listener instanceof Tema39568_10Listener ) {
	        listener.enterSalida(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof Tema39568_10Listener ) {
	        listener.exitSalida(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof Tema39568_10Visitor ) {
	        return visitor.visitSalida(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class TerminarContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = Tema39568_10Parser.RULE_terminar;
    }

	BREAK() {
	    return this.getToken(Tema39568_10Parser.BREAK, 0);
	};

	SEMI() {
	    return this.getToken(Tema39568_10Parser.SEMI, 0);
	};

	enterRule(listener) {
	    if(listener instanceof Tema39568_10Listener ) {
	        listener.enterTerminar(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof Tema39568_10Listener ) {
	        listener.exitTerminar(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof Tema39568_10Visitor ) {
	        return visitor.visitTerminar(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class CondicionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = Tema39568_10Parser.RULE_condicion;
    }

	CERO() {
	    return this.getToken(Tema39568_10Parser.CERO, 0);
	};

	UNO() {
	    return this.getToken(Tema39568_10Parser.UNO, 0);
	};

	enterRule(listener) {
	    if(listener instanceof Tema39568_10Listener ) {
	        listener.enterCondicion(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof Tema39568_10Listener ) {
	        listener.exitCondicion(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof Tema39568_10Visitor ) {
	        return visitor.visitCondicion(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}




Tema39568_10Parser.ProgramaContext = ProgramaContext; 
Tema39568_10Parser.InstruccionesContext = InstruccionesContext; 
Tema39568_10Parser.InstruccionContext = InstruccionContext; 
Tema39568_10Parser.BucleContext = BucleContext; 
Tema39568_10Parser.SentenciaContext = SentenciaContext; 
Tema39568_10Parser.SalidaContext = SalidaContext; 
Tema39568_10Parser.TerminarContext = TerminarContext; 
Tema39568_10Parser.CondicionContext = CondicionContext; 
