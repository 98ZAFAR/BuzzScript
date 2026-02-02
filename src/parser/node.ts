/**
 * AST Node Definitions
 */
export interface NodeType{
    type: string;
    value?: string|number;
    operator?: string;
    left?: NodeType;
    right?: NodeType;
    argument?: NodeType; 
    identifier?: Identifier;
    initializer?: NodeType;  
    callee?: Identifier;  
    arguments?: NodeType[];  
}

/**
 * Specific Node Interfaces
 */
export interface Program extends NodeType{
    type: "Program";
    body: Statement[];
}
export interface Statement extends NodeType{
    type: "Statement";
    expression: NodeType;
}

export interface NumberLiteral extends NodeType{
    type: "NumberLiteral";
    value: number;
}
export interface StringLiteral extends NodeType{
    type: "StringLiteral";
    value: string;
}
export interface Identifier extends NodeType{
    type: "Identifier";
    value: string;
}
export interface BinaryExpression extends NodeType{
    type: "BinaryExpression";
    operator: string;
    left: NodeType;
    right: NodeType;
}
export interface UnaryExpression extends NodeType{
    type: "UnaryExpression";
    operator: string;
    argument: NodeType;
}
export interface VariableDeclaration extends NodeType{
    type: "VariableDeclaration";
    identifier: Identifier;
    initializer: NodeType;
}
export interface FunctionDeclaration extends NodeType{
    type: "FunctionDeclaration";
    name: Identifier;
    parameters: Identifier[];
    body: Statement[];
}
export interface CallExpression extends NodeType{
    type: "CallExpression";
    callee: Identifier;
    arguments: NodeType[];
}
