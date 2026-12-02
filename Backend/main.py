import threading
import time
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

tickets = 100
itemName = "Golden Ticket"
inventory_lock = threading.Lock()

@app.get("/")
def root():
    return {"message": "Hello World"}

@app.get("/inventory")
def get_inventory():
    return {"itemName": itemName, "remaining": tickets}

@app.post("/buy")
def post_buy():
    global tickets
    if tickets <= 0:
        return {"remaining": tickets, "success": False}
    inventory_lock.acquire()
    try:
        if tickets <= 0:
            return {"remaining": tickets, "success": False}
        tickets = tickets - 1
        return {"remaining": tickets, "success": True}
    finally:
        inventory_lock.release()