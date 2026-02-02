import { ParserError } from "../error/parserError.js";
import type { Token } from "../lexer/token.js";
import { TokenTypes } from "../lexer/token.js";
import type {
    NodeType,
    Program,
    Statement,
    BinaryExpression,
    UnaryExpression,
    VariableDeclaration,
    Identifier,
    CallExpression,
    StringLiteral,
    NumberLiteral,
} from "./node.js";

/**
 * Parser Class - Implements a Recursive Descent Parser
 */
class Parser {
    private tokens: Token[];
    private position = 0;

    constructor(tokens: Token[]) {
        this.tokens = tokens;
    }

    private currentToken(): Token {
        return this.tokens[this.position] as Token;
    }

    private eat(): Token {
        return this.tokens[this.position++] as Token;
    }

    private expect(type: TokenTypes, message: string) {
        if (this.currentToken().type !== type) {
            const t = this.currentToken();
            throw new ParserError(
                `${message}. Found '${t.lexeme}' at line ${t.location.line}, column ${t.location.startColumn}`
            );
        }
        this.eat();
    }

    /**
     * Entry Point for Parsing
     */
    parse(): Program {
        const program = this.program();
        if (this.currentToken().type !== TokenTypes.EOF)
            throw new ParserError("Unexpected tokens after end of program");
        
        return program;
    }

    /** 
     * Grammar Rules Implementation     
     */
    private program(): Program {
        const body: Statement[] = [];
        while (this.currentToken().type !== TokenTypes.EOF) 
            body.push(this.statement());

        return {
            type: "Program",
            body,
        };
    }

    private statement(): Statement {
        if (
            this.currentToken().type === TokenTypes.Keyword &&
            this.currentToken().lexeme === "say"
        ) {
            this.eat();
            const identifier = this.currentToken();
            
            if (identifier.type !== TokenTypes.Identifier) {
                throw new ParserError(
                    `Expected identifier after 'say', found '${identifier.lexeme}' at line ${identifier.location.line}`
                );
            }
            this.eat();
            
            if (
                this.currentToken().type !== TokenTypes.Operator ||
                this.currentToken().lexeme !== "="
            ) {
                throw new ParserError(
                    `Expected '=' in variable declaration at line ${this.currentToken().location.line}`
                );
            }
            this.eat();
            
            const initializer = this.expression();
            if (
                this.currentToken().type === TokenTypes.Separator &&
                this.currentToken().lexeme === ";"
            ) {
                this.eat();
            }
            
            return {
                type: "Statement",
                expression: {
                    type: "VariableDeclaration",
                    identifier: {
                        type: "Identifier",
                        value: identifier.lexeme,
                    } as Identifier,
                    initializer,
                } as VariableDeclaration,
            };
        }
        
        const expr = this.expression();

        if (this.currentToken().type === TokenTypes.Separator && this.currentToken().lexeme === ";")
            this.eat();

        return {
            type: "Statement",
            expression: expr,
        };
    }

    private expression(): NodeType {
        return this.equalityExpression();
    }

    private equalityExpression(): NodeType {
        let left = this.comparisonExpression();

        while (
            this.currentToken().type === TokenTypes.Operator &&
            (this.currentToken().lexeme === "==" ||
                this.currentToken().lexeme === "!=")
        ) {
            const operator = this.eat().lexeme;
            const right = this.comparisonExpression();

            left = {
                type: "BinaryExpression",
                operator,
                left,
                right,
            } as BinaryExpression;
        }

        return left;
    }

    private comparisonExpression(): NodeType {
        let left = this.additiveExpression();

        while (
            this.currentToken().type === TokenTypes.Operator &&
            (this.currentToken().lexeme === "<" ||
                this.currentToken().lexeme === ">" ||
                this.currentToken().lexeme === "<=" ||
                this.currentToken().lexeme === ">=")
        ) {
            const operator = this.eat().lexeme;
            const right = this.additiveExpression();

            left = {
                type: "BinaryExpression",
                operator,
                left,
                right,
            } as BinaryExpression;
        }

        return left;
    }

    private additiveExpression(): NodeType {
        let left = this.multiplicativeExpression();

        while (
            this.currentToken().type === TokenTypes.Operator &&
            (this.currentToken().lexeme === "+" ||
                this.currentToken().lexeme === "-")
        ) {
            const operator = this.eat().lexeme;
            const right = this.multiplicativeExpression();

            left = {
                type: "BinaryExpression",
                operator,
                left,
                right,
            } as BinaryExpression;
        }

        return left;
    }

    private multiplicativeExpression(): NodeType {
        let left = this.unaryExpression();

        while (
            this.currentToken().type === TokenTypes.Operator &&
            (this.currentToken().lexeme === "*" ||
                this.currentToken().lexeme === "/" ||
                this.currentToken().lexeme === "%")
        ) {
            const operator = this.eat().lexeme;
            const right = this.unaryExpression();

            left = {
                type: "BinaryExpression",
                operator,
                left,
                right,
            } as BinaryExpression;
        }

        return left;
    }

    private unaryExpression(): NodeType {
        if (
            this.currentToken().type === TokenTypes.Operator &&
            ["+", "-", "!"].includes(this.currentToken().lexeme)
        ) {
            const operator = this.eat().lexeme;
            const argument = this.unaryExpression();

            return {
                type: "UnaryExpression",
                operator,
                argument,
            } as UnaryExpression;
        }

        return this.primaryExpression();
    }

    private primaryExpression(): NodeType {
        const token = this.currentToken();

        switch (token.type) {
            case TokenTypes.Number:
                this.eat();
                return {
                    type: "NumberLiteral",
                    value: Number(token.lexeme),
                } as NumberLiteral;

            case TokenTypes.String:
                this.eat();
                return {
                    type: "StringLiteral",
                    value: token.lexeme,
                } as StringLiteral;

            case TokenTypes.Identifier:
                const identifierName = token.lexeme;
                this.eat();
                
                if (
                    this.currentToken().type === TokenTypes.OpenParen
                ) {
                    this.eat(); 
                    const args: NodeType[] = [];
                    
                    if (this.currentToken().type !== TokenTypes.CloseParen) {
                        do {
                            args.push(this.expression());
                            if (
                                this.currentToken().type === TokenTypes.Separator &&
                                this.currentToken().lexeme === ","
                            ) {
                                this.eat();
                            } else {
                                break;
                            }
                        } while (this.currentToken().type !== TokenTypes.CloseParen);
                    }
                    
                    this.expect(TokenTypes.CloseParen, "Expected ')' after function arguments");
                    
                    return {
                        type: "CallExpression",
                        callee: {
                            type: "Identifier",
                            value: identifierName,
                        } as Identifier,
                        arguments: args,
                    } as CallExpression;
                }
                
                return {
                    type: "Identifier",
                    value: identifierName,
                } as Identifier;

            case TokenTypes.OpenParen:
                this.eat();
                const expr = this.expression();
                this.expect(TokenTypes.CloseParen, "Expected ')'");
                return expr;


            default:
                throw new ParserError(
                    `Unexpected token '${token.lexeme}' at line ${token.location.line}, column ${token.location.startColumn}`
                );
        }
    }
}

export { Parser };