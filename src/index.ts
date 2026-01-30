import { Lexer } from "./lexer/lexer.js";

const input = `say xYz12  =   'tsting';
               define greet() {
                   display("Hello, World!");
               }
               
               say a = 42 + 60;`;

const LexerInstance = new Lexer(input);
let token;
do {
    token = LexerInstance.getNextToken();
    console.log(token);
} while (LexerInstance.peek() !== null);