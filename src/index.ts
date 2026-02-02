import { Lexer } from "./lexer/lexer.js";
import * as fs from "fs";
import { TokenTypes } from "./lexer/token.js";

const input = fs.readFileSync('demo/test.bs', "utf-8");


const LexerInstance = new Lexer(input);
let Tokens = [];
let token;
do {
    token = LexerInstance.getNextToken();
    Tokens.push(token);
} while (token.type !== TokenTypes.EOF);

import { Parser } from "./parser/parser.js";

const ParserInstance = new Parser(Tokens);
const AST = ParserInstance.parse();
console.log(JSON.stringify(AST, null, 2));