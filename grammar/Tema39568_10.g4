grammar Tema39568_10;

programa
    : instrucciones EOF
    ;

instrucciones
    : instruccion+
    ;

instruccion
    : bucle
    ;

bucle
    : DO LBRACE sentencia RBRACE WHILE LPAREN condicion RPAREN SEMI
    ;


sentencia
    : salida
    | salida sentencia
    | terminar
    ;

salida
    : PUTS LPAREN CADENA RPAREN SEMI
    ;

terminar
    : BREAK SEMI
    ;

condicion
    : CERO
    | UNO
    ;

DO : 'do';
WHILE : 'while';
PUTS : 'puts';
BREAK : 'break';
CERO : '0';
UNO : '1';
LPAREN : '(';
RPAREN : ')';
LBRACE : '{';
RBRACE : '}';
SEMI : ';';

CADENA
    : '"' ([a-zA-Z0-9.,!?:; ] )* '"'
    ;

WS
    : [ \t\r\n]+ -> skip
    ;