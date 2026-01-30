import { Lexer } from "./lexer/lexer.js";

const input = `say xYz12  =     10;
               define greet() {
                   display("Hello, World!");
               }`;

const LexerInstance = new Lexer(input);
let token;
do {
    token = LexerInstance.getNextToken();
    console.log(token);
} while (token.type !== "EOF");