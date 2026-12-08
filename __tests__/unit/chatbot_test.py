import numpy as np
from backend.chatbot.ai_rag_chatbot import ask, doc_embeddings, create_prompt 
#pytest used for python, jest for JS. define function
#create_prompt (question, context) checks if question put together correctly
def test_prompt_contains_question():

    prompt = create_prompt(
        "Find me a sunny bench",
        "Bench A is sunny"
    )
#assert checks if true => passes test
    assert "Find me a sunny bench" in prompt

def test_prompt_contains_context():

    prompt = create_prompt(
        "Find me a sunny bench",
        "Bench A is sunny"
    )

    assert "Bench A is sunny" in prompt

def test_prompt_alt_response():

    prompt = create_prompt(
        "Find me a bench",
        "Bench A"
    )

    assert "I'm sorry I can't help you with that!" in prompt
    assert "Help & Support" in prompt

def test_ask_returns_response():
    response = ask('Find me a sunny bench')

    assert response is not None
    assert len(response)>1
