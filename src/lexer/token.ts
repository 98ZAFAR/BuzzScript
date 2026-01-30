export interface Token {
    type: string;
    value: string;
}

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