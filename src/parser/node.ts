/**
 * Base AST Node
 */
export interface BaseNode {
  type: string;
}

export interface Program extends BaseNode {
  type: "Program";
  body: Statement[];
}

export interface Statement extends BaseNode {
  type: "Statement";
  expression: Expression;
}

export type Expression =
  | NumberLiteral
  | StringLiteral
  | Identifier
  | BinaryExpression
  | UnaryExpression
  | VariableDeclaration
  | VariableAssignment
  | CallExpression;

export interface NumberLiteral extends BaseNode {
  type: "NumberLiteral";
  value: number;
}

export interface StringLiteral extends BaseNode {
  type: "StringLiteral";
  value: string;
}

export interface Identifier extends BaseNode {
  type: "Identifier";
  name: string;
}

export interface BinaryExpression extends BaseNode {
  type: "BinaryExpression";
  operator: string;
  left: Expression;
  right: Expression;
}

export interface UnaryExpression extends BaseNode {
  type: "UnaryExpression";
  operator: string;
  argument: Expression;
}

export interface VariableDeclaration extends BaseNode {
  type: "VariableDeclaration";
  identifier: Identifier;
  initializer: Expression;
}

export interface VariableAssignment extends BaseNode {
  type: "VariableAssignment";
  identifier: Identifier;
  value: Expression;
}

export interface FunctionDeclaration extends BaseNode {
  type: "FunctionDeclaration";
  name: Identifier;
  parameters: Identifier[];
  body: Statement[];
}

export interface CallExpression extends BaseNode {
  type: "CallExpression";
  callee: Identifier;
  arguments: Expression[];
}

export type NodeType = Program | Statement | Expression;
