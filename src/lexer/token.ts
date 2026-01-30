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
    Comment,
    EOF
}

export interface Token {
    type: TokenTypes;
    lexeme: string;
}