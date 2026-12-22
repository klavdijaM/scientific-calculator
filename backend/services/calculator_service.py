from engine.tokenizer import Tokenizer
from engine.parser import Parser
from engine.evaluator import Evaluator

def calculate_expression(expression: str) -> float:
    tokenizer = Tokenizer()
    parser = Parser()
    evaluator = Evaluator()
    
    tokens = tokenizer.tokenize(expression)
    ast = parser.parse(tokens)
    result = evaluator.evaluate(ast)
    
    return result