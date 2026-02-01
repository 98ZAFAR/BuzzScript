import { Lexer } from "./lexer/lexer.js";
import * as fs from "fs";
import { TokenTypes } from "./lexer/token.js";

const input = fs.readFileSync('demo/test.bs', "utf-8");


const LexerInstance = new Lexer(input);
let token;
do {
    token = LexerInstance.getNextToken();
    console.log(token);
} while (token.type !== TokenTypes.EOF);