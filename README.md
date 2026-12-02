FIRST TIME SETUP

BACKEND - poweshell
From the project root run the following commands
cd Backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload


FRONTEND - terminal
From the project root run the following commands
cd Frontend
npm install
npm run dev


TO RUN THE PROJECT
Once the initial setup is complete run these commands to start the project

BACKEND - powershell
cd Backend
.\venv\Scripts\Activate.ps1
uvicorn main:app --reload

FRONTEND - terminal
cd Frontend
npm run dev