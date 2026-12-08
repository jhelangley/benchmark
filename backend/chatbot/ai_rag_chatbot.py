from pathlib import Path
#from sentence_transformers import SentenceTransformer
from openai import OpenAI
# import streamlit as st
import numpy as np
from dotenv import load_dotenv
import os
from fastapi import APIRouter
from pydantic import BaseModel


load_dotenv()

openAI_key = os.getenv("OPENAI_API_KEY")

#model = SentenceTransformer('all-MiniLM-L6-v2')
client = OpenAI(api_key=openAI_key)
import json
import numpy as np



BASE_DIR = Path(__file__).resolve().parent.parent
with open(BASE_DIR / 'data/TEST_bench_locations.json', 'r') as file:
    test_locations = json.load(file)
with open(BASE_DIR / 'data/TEST_bench_shade.json', 'r') as file:
    test_shade = json.load(file)

     

locations_text = json.dumps(test_locations)
shade_text = json.dumps(test_shade)

documents = [locations_text, shade_text,
             "The average person takes 12 minutes to walk 1 km or 1 kilometre.",
             "1 kilometre is 0.621371 miles."]

#convert documents to vectors
#doc_embeddings = model.encode(documents)

# # streamlit UI
# st.title('Benchmark')
# st.subheader('Meet Benchy, our AI-powered chatbot')
# st.write("Hello! I'm Benchy. I'm here to help you find the perfect bench.")
# st.write("Looking for somewhere sunny or shady to sit? Just ask me! I'll recommend you nearby benches and tell you how far away they are.")

# question = st.text_input('Ask a question about amenities near Victoria!')

def create_prompt(question, context):

    prompt = f"""
    You are a helpful assistant for Pool Request's application 'Benchmark'. 
    Use ONLY the context below and documents to answer the question.
    You have access to the Benchmark dataset which contains bench IDs, latitude and longitude co-ordinates, various amenities, and sunlight and shade information.
    When a user asks you for nearest amenities near them, list ONLY the names of the places they can go, how far it is in MILES AND whether or not it is sunny or in shade. 
    If it has a backrest or armrest include this information, otherwise do not mention the backrest or armrest.
    List 1 bench unless they ask for a specific nunmber of benches. Do NOT give them the node IDs of the benches.
    Instead of providing longitude and latitude co-ordinates, tell them if it is South, East, West or North. 
    Tell them how long it should take for them to walk there based on the average page of 12 minutes per kilometre, reporting time to the nearest whole minute.
    Give the user the distance in metres ONLY UNLESS the distance >= 1km, in which case report in kilometres.
    If the user asks for sunny or shaded benches, use the node ID where the amenity is "bench" and link it to the shade_text dataset 
    where the node ID is matching. 

    Context:
    {context}

    Question:
    {question}

    If the answer is not in the context, say:
    "I'm sorry I can't help you with that! Please contact help & support
    through the 'Help & Support' button in your profile page."
    """

    return prompt

def ask(question):
    # Retrieval
    #question_emb = model.encode([question])
    retrieved_context = documents

    # Augmented Generation

    prompt = create_prompt(question, retrieved_context)

    response = client.chat.completions.create(
        model="gpt-4.1-mini",
        messages=[{
            "role": "user",
            "content": prompt
        }]
    )

    answer = response.choices[0].message.content

    return answer

#ENDPOINT

router = APIRouter()

class ChatRequests(BaseModel):
    question: str

@router.post("/chat")
def chat(request: ChatRequests):
    answer = ask(request.question)
    return {"answer": answer}

# if question:
#     ask(question)