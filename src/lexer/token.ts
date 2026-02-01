export enum TokenTypes{
    Keyword,
    Identifier,
    NumberLiteral,
    Operator,
    Separator,
    StringLiteral,
    OpenParen,
    CloseParen,
    OpenBrace,
    CloseBrace,
    OpenBracket,
    CloseBracket,
    EOF
}

export interface Token {
    type: TokenTypes;
    lexeme: string;
    location: { line: number; startColumn: number; endColumn?: number;};
}