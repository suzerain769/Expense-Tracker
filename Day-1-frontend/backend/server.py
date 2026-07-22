from fastapi import FastAPI
app= FastAPI()
@app.get("/")
def hello():
    return {"message": "Hello! I am a FastAPI server!"}

