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
    Comment,
    EOF
}