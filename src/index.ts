import { Lexer } from "./lexer/lexer.js";

const input = `say xYz12  =     10;`;

const LexerInstance = new Lexer(input);
let token;
do {
    token = LexerInstance.getNextToken();
    console.log(token);
} while (token.type !== "EOF");