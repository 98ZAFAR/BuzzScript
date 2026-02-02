export enum TokenTypes{
    Keyword,
    Identifier,
    Number,
    Operator,
    Separator,
    String,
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