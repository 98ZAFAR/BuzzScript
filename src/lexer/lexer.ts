import { lexerError } from "../error/handler.js";
import { TokenTypes } from "./token.js";
import type { Token } from "./token.js";

export class Lexer{
    private input: string;
    private position: number = 0;
    private line: number = 1;
    private column: number = 1;
    private currentChar: string | null;

    private keywords: Set<string> = new Set([
        "if", "else", "while", "for", "define", "return", "say"
    ]);

    constructor(input:string){
        this.input = input;
        this.currentChar = this.input.charAt(this.position) || null;
    }

    public peek(offset: number = 1): string | null {
        const nextPos = this.position + offset;
        if (nextPos >= this.input.length) {
            return null;
        }
        return this.input.charAt(nextPos) || null;
    }
    private advance(): void {
        if (this.currentChar === '\n') {
            this.line++;
            this.column = 1;
        } else {
            this.column++;
        }
        this.position++;
        this.currentChar = this.input.charAt(this.position) || null;
    }
    private skipWhitespace(): void {
        while (this.currentChar !== null && /\s/.test(this.currentChar)) {
            this.advance();
        }

    }

    private skipComment(): void {
        if (this.currentChar !== '/' || this.peek() !== '/') {
            return;
        }
        while (this.currentChar !== null && this.currentChar as string !== '\n') {
            this.advance();
        }
    }
    
    private readString(delimiter: string): string {
        let result = '';
        this.advance();
        
        while (this.currentChar !== null && this.currentChar !== delimiter) {
            if (this.currentChar === '\\') {
                this.advance();
                if (this.currentChar === null) {
                    throw new lexerError("Unterminated string literal");
                }
                switch (this.currentChar as string) {
                    case 'n':
                        result += '\n';
                        break;
                    case 't':
                        result += '\t';
                        break;
                    case 'r':
                        result += '\r';
                        break;
                    case '\\':
                        result += '\\';
                        break;
                    case '"':
                        result += '"';
                        break;
                    case "'":
                        result += "'";
                        break;
                    default:
                        result += this.currentChar;
                }
                this.advance();
            } else {
                result += this.currentChar;
                this.advance();
            }
        }
        
        if (this.currentChar === null) {
            throw new lexerError("Unterminated string literal");
        }
        this.advance();
        return result;
    }
    private readWhile(condition: (char: string) => boolean): string {
        let result = '';
        while (this.currentChar !== null && condition(this.currentChar)) {
            result += this.currentChar;
            this.advance();
        }
        return result;
    }
    public getNextToken(): Token {
        this.skipWhitespace();
        this.skipComment();
        this.skipWhitespace();
        if (this.currentChar === null) {
            return { type: TokenTypes.EOF, lexeme: '', location: { line: this.line, startColumn: this.column } };
        }
        if (/[a-zA-Z_]/.test(this.currentChar)) {
            const startColumn = this.column;
            const identifier = this.readWhile(char => /[a-zA-Z0-9_]/.test(char));
            const type = this.keywords.has(identifier) ? TokenTypes.Keyword : TokenTypes.Identifier;
            return { type: type, lexeme: identifier, location: { line: this.line, startColumn: startColumn, endColumn: this.column } };
        }
        if (/\d/.test(this.currentChar)) {
            const startColumn = this.column;
            let number = this.readWhile(char => /\d/.test(char));
            
            if (this.currentChar as string === '.' && this.peek() !== null && /\d/.test(this.peek()!)) {
                number += this.currentChar;
                this.advance();
                number += this.readWhile(char => /\d/.test(char));
            }

            return { type: TokenTypes.NumberLiteral, lexeme: number, location: { line: this.line, startColumn: startColumn, endColumn: this.column } };
        }
        if (this.currentChar === '"') {
            const startColumn = this.column;
            const str = this.readString('"');
            return { type: TokenTypes.StringLiteral, lexeme: str, location: { line: this.line, startColumn: startColumn, endColumn: this.column } };
        }
        if (this.currentChar === "'") {
            const startColumn = this.column;
            const str = this.readString("'");
            return { type: TokenTypes.StringLiteral, lexeme: str, location: { line: this.line, startColumn: startColumn, endColumn: this.column } };
        }

        const singleCharTokens: { [key: string]: TokenTypes } = {
            '+': TokenTypes.Operator,
            '-': TokenTypes.Operator,
            '*': TokenTypes.Operator,
            '/': TokenTypes.Operator,
            '%' : TokenTypes.Operator,
            '!': TokenTypes.Operator,
            '=': TokenTypes.Operator,
            '<': TokenTypes.Operator,
            '>': TokenTypes.Operator,
            '(': TokenTypes.OpenParen,
            ')': TokenTypes.CloseParen,
            '{': TokenTypes.OpenBrace,
            '}': TokenTypes.CloseBrace,
            '[': TokenTypes.OpenBracket,
            ']': TokenTypes.CloseBracket,
            ',': TokenTypes.Separator,
            ';': TokenTypes.Separator,
        };

        const multipleCharTokens: { [key: string]: TokenTypes } = {
            '==': TokenTypes.Operator,
            '!=': TokenTypes.Operator,
            '<=': TokenTypes.Operator,
            '>=': TokenTypes.Operator,
            '++': TokenTypes.Operator,
            '--': TokenTypes.Operator,
            '&&': TokenTypes.Operator,
            '||': TokenTypes.Operator,
            '+=': TokenTypes.Operator,
            '-=': TokenTypes.Operator,
            '*=': TokenTypes.Operator,
            '/=': TokenTypes.Operator,
        };

        if (this.currentChar in singleCharTokens) {
            const startColumn = this.column;
            const char = this.currentChar as string;
            
            if (this.peek() !== null) {
                const twoChar = char + this.peek();
                if (twoChar in multipleCharTokens) {
                    this.advance();
                    this.advance();
                    return { type: multipleCharTokens[twoChar] as TokenTypes, lexeme: twoChar, location: { line: this.line, startColumn: startColumn, endColumn: this.column } };
                }
            }
            
            this.advance();
            return { type: singleCharTokens[char] as TokenTypes, lexeme: char, location: { line: this.line, startColumn: startColumn, endColumn: this.column } };
        }
        throw new lexerError(`Unexpected character: ${this.currentChar}`);
    }
}