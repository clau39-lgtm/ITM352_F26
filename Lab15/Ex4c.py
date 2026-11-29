import os
from pathlib import Path
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv(Path(__file__).resolve().parent / ".env")
client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key=os.environ["OPENROUTER_API_KEY"]
)
MODEL = "openrouter/free"

system_context = input("Enter system context (or leave blank for default): ")

messages = [{"role": "system", "content": system_context}]
print("Welcome to your custom assistant! Type 'quit' to exit.")

while True:
    user_text = input("You: ")
    # 1. Exit if the user types quit
    if user_text.lower() == "quit":
        break
    if not user_text.strip():
        print("Please enter a message.")
        continue
    # 2. Append the user's message to messages
    messages.append({"role": "user", "content": user_text})
    # 3. Call client.chat.completions.create() with the full messages list
    response = client.chat.completions.create(
        model=MODEL,
        messages=messages
    )
    # 4. Print the reply
    reply = response.choices[0].message.content
    print(f"Assistant: {reply}")
    # 5. Append the reply as an assistant message
    messages.append({"role": "assistant", "content": reply})