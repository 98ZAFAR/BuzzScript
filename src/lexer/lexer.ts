import { TokenTypes } from "./token.js";
import type { Token } from "./token.js";

export class Lexer{
    private input: string;
    private position: number = 0;
    private currentChar: string | null;

    private keywords: Set<string> = new Set([
        "if", "else", "while", "for", "define", "return", "say"
    ]);

    constructor(input:string){
        this.input = input;
        this.currentChar = this.input.charAt(this.position) || null;
    }

    private advance(): void {
        this.position++;
        this.currentChar = this.input.charAt(this.position) || null;
    }
    private skipWhitespace(): void {
        while (this.currentChar !== null && /\s/.test(this.currentChar)) {
            this.advance();
        }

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
        if (this.currentChar === null) {
            return { type: TokenTypes[TokenTypes.EOF], value: '' };
        }
        if (/[a-zA-Z_]/.test(this.currentChar)) {
            const identifier = this.readWhile(char => /[a-zA-Z0-9_]/.test(char));
            const type = this.keywords.has(identifier) ? TokenTypes.Keyword : TokenTypes.Identifier;
            return { type: TokenTypes[type], value: identifier };
        }
        if (/\d/.test(this.currentChar)) {
            const number = this.readWhile(char => /\d/.test(char));
            return { type: TokenTypes[TokenTypes.NumberLiteral], value: number };
        }
        if (this.currentChar === '"') {
            this.advance();
            const str = this.readWhile(char => char !== '"');
            this.advance();
            return { type: TokenTypes[TokenTypes.StringLiteral], value: str };
        }
        const singleCharTokens: { [key: string]: TokenTypes } = {
            '+': TokenTypes.Operator,
            '-': TokenTypes.Operator,
            '*': TokenTypes.Operator,
            '/': TokenTypes.Operator,
            '=': TokenTypes.Operator,
            '(': TokenTypes.OpenParen,
            ')': TokenTypes.CloseParen,
            '{': TokenTypes.OpenBrace,
            '}': TokenTypes.CloseBrace,
            ';': TokenTypes.Separator,
        };
        if (this.currentChar in singleCharTokens) {
            const char = this.currentChar;
            this.advance();
            return { type: TokenTypes[singleCharTokens[char] || TokenTypes.StringLiteral], value: char };
        }
        throw new Error(`Unexpected character: ${this.currentChar}`);
    }
}