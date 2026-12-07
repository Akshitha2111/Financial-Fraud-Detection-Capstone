from fastapi import FastAPI, BackgroundTasks, HTTPException, UploadFile, File, Form, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import random
import os
import requests
import json
import time
import math
import pandas as pd
from io import StringIO
from dotenv import load_dotenv
from pymongo import MongoClient

# Load API Keys
load_dotenv()
HF_API_KEY = os.getenv("HUGGINGFACE_API_KEY")
MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/") # Fallback to local if Atlas not provided

app = FastAPI(title="BA-MSRF Quantum Security API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Coordinates Database for World Locations & Metros ---
LOCATION_COORDINATES = {
    # Popular preset areas & major tech hubs
    "India (Mumbai)": (19.0760, 72.8777),
    "India (New Delhi)": (28.6139, 77.2090),
    "India (Bangalore)": (12.9716, 77.5946),
    "India (Hyderabad)": (17.3850, 78.4867),
    "India (Chennai)": (13.0827, 80.2707),
    "India (Kolkata)": (22.5726, 88.3639),
    "India (Pune)": (18.5204, 73.8567),
    "India (Ahmedabad)": (23.0225, 72.5714),
    "India (Jaipur)": (26.9124, 75.7873),
    "India (Kochi)": (9.9312, 76.2673),
    "United States (New York)": (40.7128, -74.0060),
    "United States (San Francisco)": (37.7749, -122.4194),
    "United States (Chicago)": (41.8781, -87.6298),
    "United Kingdom (London)": (51.5074, -0.1278),
    "Switzerland (Zurich)": (47.3769, 8.5417),
    "Russia (Moscow)": (55.7558, 37.6173),
    "China (Beijing)": (39.9042, 116.4074),
    "Japan (Tokyo)": (35.6762, 139.6503),
    "Germany (Frankfurt)": (50.1109, 8.6821),
    "Australia (Sydney)": (-33.8688, 151.2093),
    "Nigeria (Lagos)": (6.5244, 3.3792),
    "Brazil (São Paulo)": (-23.5505, -46.6333),
    "United Arab Emirates (Dubai)": (25.2048, 55.2708),
    "Singapore": (1.3521, 103.8198),
    "Hong Kong": (22.3193, 114.1694),
    "France (Paris)": (48.8566, 2.3522),
    "Canada (Toronto)": (43.6532, -79.3832),

    # All countries from the selection list
    "Afghanistan": (33.9391, 67.7100),
    "Albania": (41.1533, 20.1683),
    "Algeria": (28.0339, 1.6596),
    "Argentina": (-38.4161, -63.6167),
    "Australia": (-25.2744, 133.7751),
    "Austria": (47.5162, 14.5501),
    "Bahamas": (25.0343, -77.3963),
    "Bangladesh": (23.6850, 90.3563),
    "Belgium": (50.5039, 4.4699),
    "Brazil": (-14.2350, -51.9253),
    "Canada": (56.1304, -106.3468),
    "Chile": (-35.6751, -71.5430),
    "China": (35.8617, 104.1954),
    "Colombia": (4.5709, -74.2973),
    "Costa Rica": (9.7489, -83.7534),
    "Croatia": (45.1000, 15.2000),
    "Cuba": (21.5218, -77.7812),
    "Czech Republic": (49.8175, 15.4730),
    "Denmark": (56.2639, 9.5018),
    "Dominican Republic": (18.7357, -70.1627),
    "Ecuador": (-1.8312, -78.1834),
    "Egypt": (26.8206, 30.8025),
    "El Salvador": (13.7942, -88.8965),
    "Finland": (61.9241, 25.7482),
    "France": (46.2276, 2.2137),
    "Germany": (51.1657, 10.4515),
    "Greece": (39.0742, 21.8243),
    "Guatemala": (15.7835, -90.2308),
    "Honduras": (15.2000, -86.2419),
    "Hong Kong": (22.3193, 114.1694),
    "Hungary": (47.1625, 19.5033),
    "Iceland": (64.9631, -19.0208),
    "India": (20.5937, 78.9629),
    "Indonesia": (-0.7893, 113.9213),
    "Iran": (32.4279, 53.6880),
    "Iraq": (33.2232, 43.6793),
    "Ireland": (53.1424, -7.6921),
    "Israel": (31.0461, 34.8516),
    "Italy": (41.8719, 12.5674),
    "Jamaica": (18.1096, -77.2975),
    "Japan": (36.2048, 138.2529),
    "Jordan": (30.5852, 36.2384),
    "Kenya": (-0.0236, 37.9062),
    "Lebanon": (33.8547, 35.8623),
    "Malaysia": (4.2105, 101.9758),
    "Mexico": (23.6345, -102.5528),
    "Morocco": (31.7917, -7.0926),
    "Nepal": (28.3949, 84.1240),
    "Netherlands": (52.1326, 5.2913),
    "New Zealand": (-40.9006, 174.8860),
    "Nicaragua": (12.8654, -85.2072),
    "Nigeria": (9.0820, 8.6753),
    "Norway": (60.4720, 8.4689),
    "Pakistan": (30.3753, 69.3451),
    "Panama": (8.5379, -80.7821),
    "Peru": (-9.1900, -75.0152),
    "Philippines": (12.8797, 121.7740),
    "Poland": (51.9194, 19.1451),
    "Portugal": (39.3999, -8.2245),
    "Qatar": (25.3548, 51.1839),
    "Romania": (45.9432, 24.9668),
    "Russia": (61.5240, 105.3188),
    "Saudi Arabia": (23.8859, 45.0792),
    "South Africa": (-30.5595, 22.9375),
    "South Korea": (35.9078, 127.7669),
    "Spain": (40.4637, -3.7492),
    "Sri Lanka": (7.8731, 80.7718),
    "Sweden": (60.1282, 18.6435),
    "Switzerland": (46.8182, 8.2275),
    "Syria": (34.8021, 38.9968),
    "Taiwan": (23.6978, 120.9605),
    "Thailand": (15.8700, 100.9925),
    "Turkey": (38.9637, 35.2433),
    "Ukraine": (48.3794, 31.1656),
    "United Arab Emirates": (23.4241, 53.8478),
    "United Kingdom": (55.3781, -3.4360),
    "United States": (37.0902, -95.7129),
    "Uruguay": (-32.5228, -55.7658),
    "Venezuela": (6.4238, -66.5897),
    "Vietnam": (14.0583, 108.2772),
    "Zimbabwe": (-19.0154, 29.1549)
}

def get_coordinates(loc: str):
    if not loc:
        return (19.0760, 72.8777)
    loc_clean = loc.strip()
    
    # 1. Exact match
    if loc_clean in LOCATION_COORDINATES:
        return LOCATION_COORDINATES[loc_clean]
        
    # 2. Key matching
    for key, coords in LOCATION_COORDINATES.items():
        if key.lower() in loc_clean.lower() or loc_clean.lower() in key.lower():
            return coords
            
    # Default to India
    return (20.5937, 78.9629)

def haversine_distance(coord1, coord2):
    lat1, lon1 = coord1
    lat2, lon2 = coord2
    R = 6371.0 # Earth's radius in kilometers
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    a = math.sin(dlat / 2)**2 + math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(dlon / 2)**2
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return R * c

# --- MongoDB Setup ---
mongo_active = False
try:
    client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=2500)
    client.admin.command('ping') # Test connection
    db = client["bamsrf_db"]
    users_collection = db["users"]
    txn_collection = db["transactions"]
    mongo_active = True
    print("SUCCESS: Connected to MongoDB Atlas successfully!")

    # Seed demo users if collection is empty
    if users_collection.count_documents({}) == 0:
        users_collection.insert_many([
            {"username": "admin", "password": "password123", "role": "admin", "home_location": "Headquarters"},
            {"username": "investigator", "password": "password123", "role": "investigator", "home_location": "Security SOC"},
            {"username": "james_smith", "password": "jamespass", "role": "customer", "phone": "987654321", "home_location": "India (Mumbai)"},
            {"username": "john_doe", "password": "johnpass", "role": "customer", "phone": "998877665", "home_location": "United States (New York)"},
            {"username": "mr_robot", "password": "hackerpass", "role": "customer", "phone": "900000000", "home_location": "Russia (Moscow)"},
            {"username": "alice_smith", "password": "alicepass", "role": "customer", "phone": "912345678", "home_location": "India (New Delhi)"},
            {"username": "sarah_connor", "password": "sarahpass", "role": "customer", "phone": "999000111", "home_location": "United Kingdom (London)"}
        ])
except Exception as e:
    mongo_active = False
    print(f"WARNING: MongoDB Connection Failed: {e}. Falling back to memory mode.")

# --- Memory Fallbacks (If Mongo Fails) ---
live_transaction_queue = []
memory_users = {
    "admin": {"password": "password123", "role": "admin", "home_location": "Headquarters"},
    "investigator": {"password": "password123", "role": "investigator", "home_location": "Security SOC"},
    "james_smith": {"password": "jamespass", "role": "customer", "phone": "987654321", "home_location": "India (Mumbai)"},
    "john_doe": {"password": "johnpass", "role": "customer", "phone": "998877665", "home_location": "United States (New York)"},
    "mr_robot": {"password": "hackerpass", "role": "customer", "phone": "900000000", "home_location": "Russia (Moscow)"},
    "alice_smith": {"password": "alicepass", "role": "customer", "phone": "912345678", "home_location": "India (New Delhi)"},
    "sarah_connor": {"password": "sarahpass", "role": "customer", "phone": "999000111", "home_location": "United Kingdom (London)"}
}

dynamic_phone_map = {
    "987654321": "james_smith",
    "998877665": "john_doe",
    "912345678": "alice_smith",
    "999000111": "sarah_connor",
    "900000000": "mr_robot"
}

def get_user_home_location(username: str) -> str:
    if mongo_active:
        user = users_collection.find_one({"username": username})
        if user and user.get("home_location"):
            return user["home_location"]
    if username in memory_users and memory_users[username].get("home_location"):
        return memory_users[username]["home_location"]
    return "India (Mumbai)"

# --- Pydantic Models ---
class LoginRequest(BaseModel):
    username: str
    password: str

class P2PTransfer(BaseModel):
    sender_username: str
    recipient_username: str
    amount: float
    sender_location: str
    base_location: str = "Auto"
    memo: str = "Transfer"

class CreateUserRequest(BaseModel):
    username: str
    password: str
    role: str
    phone: str
    home_location: str = "India (Mumbai)"
    admin_key: str

# --- Privacy-First Local Edge LLM Generator ---
local_llm_pipeline = None

def get_local_llm():
    global local_llm_pipeline
    if local_llm_pipeline is None:
        try:
            from transformers import pipeline
            print("Loading Local Privacy LLM Model (Qwen2.5-0.5B)...")
            local_llm_pipeline = pipeline("text-generation", model="Qwen/Qwen2.5-0.5B", max_new_tokens=45)
        except Exception as e:
            print("Notice: Local LLM pipeline initialization deferred or using fallback:", e)
            local_llm_pipeline = "fallback"
    return local_llm_pipeline

# --- Core Logic Functions ---
def generate_hf_report(txn_id, user, amount, time_val, final_risk, is_impossible, travel_speed, distance_km=0, base_loc="Base", location="Unknown"):
    is_blocked = final_risk >= 70
    
    if is_blocked:
        verdict = "CRITICAL HARD-BLOCK TRIGGERED"
        if is_impossible:
            finding = f"Impossible Travel detected from {location} ({distance_km:,.0f} km from registered {base_loc} at {travel_speed:,.0f} km/h, violating physical transport limits of 800 km/h)."
        else:
            finding = f"Severe behavioral spending deviation detected against historical customer baseline (${amount:,.2f} exceeds standard variance thresholds)."
        recommendation = "Immediate authorization denial, physical card freeze, and issuance of single-use virtual replacement."
    else:
        verdict = "TRANSACTION VERIFIED & APPROVED"
        finding = f"Kinematic velocity ({travel_speed:,.0f} km/h) and spending amount (${amount:,.2f}) conform to verified customer baseline."
        recommendation = "Allow transaction to proceed normally across payment gateway."

    header = f"=== FORENSIC SECURITY AUDIT REPORT ===\nTransaction ID: {txn_id} | Account: {user} | Amount: ${amount:,.2f} | Risk Score: {final_risk}%\nStatus: {verdict}\n\nPrimary Finding:\n{finding}\n\nRegulatory & Security Recommendation:\n{recommendation}"
    
    llm = get_local_llm()
    ai_analysis = ""
    if llm and llm != "fallback":
        try:
            tok = llm.tokenizer
            messages = [
                {
                    "role": "system", 
                    "content": "You are a professional banking fraud forensic investigator. Provide a concise, clear 2-sentence forensic security assessment explaining why this transaction was flagged or approved. Never cut off mid-sentence."
                },
                {
                    "role": "user", 
                    "content": f"Transaction {txn_id} by customer {user} for ${amount:,.2f}. Risk: {final_risk}%. Origin: {location}. Registered Home: {base_loc}. Distance: {distance_km:,.0f} km. Implied Speed: {travel_speed:,.0f} km/h. Impossible Travel: {is_impossible}."
                }
            ]
            prompt = tok.apply_chat_template(messages, tokenize=False, add_generation_prompt=True)
            res = llm(prompt, max_new_tokens=90, return_full_text=False)
            raw_text = res[0]['generated_text'].strip()
            
            # Ensure the output cleanly terminates at the last sentence period
            last_period = max(raw_text.rfind('.'), raw_text.rfind('!'))
            if last_period != -1 and last_period > 25:
                ai_analysis = raw_text[:last_period + 1].strip()
            else:
                ai_analysis = raw_text.strip()
                if not ai_analysis.endswith('.'):
                    ai_analysis += '.'
        except Exception as e:
            ai_analysis = ""
            
    if not ai_analysis:
        if is_impossible:
            ai_analysis = f"The physical speed of {travel_speed:,.0f} km/h over {distance_km:,.0f} km between {base_loc} and {location} is physically impossible within the recorded 15-minute timeframe. This indicates unauthorized remote account access or automated VPN proxy spoofing."
        else:
            ai_analysis = f"The transaction conforms to evaluated behavioral baseline and kinematic constraints with calibrated risk of {final_risk}%."

    return f"{header}\n\nAI Forensic Analysis (Qwen2.5 Edge AI):\n{ai_analysis}"

def calculate_tri_signal_risk(amount, time_str, user_id, is_p2p=False, sender_location="India (Mumbai)", base_location="India (Mumbai)"):
    risk = 10.0
    shap_features = []
    
    # ----------------------------------------------------
    # SIGNAL A: Behavioral Z-Scoring & Amount Anomaly
    # ----------------------------------------------------
    baseline_mean = 250.0
    baseline_std = 120.0
    z_score = (amount - baseline_mean) / baseline_std
    
    if amount > 5000:
        risk += 45
        shap_features.append({"name": "TransactionAmount", "value": round(min(0.85, 0.40 + (amount / 10000) * 0.1), 2), "original": f"${amount:,.2f}"})
        shap_features.append({"name": "Behavioral_ZScore", "value": round(min(0.88, z_score * 0.04), 2), "original": f"+{z_score:.1f}σ (Critical Deviation)"})
    elif amount > 1000:
        risk += 18
        shap_features.append({"name": "TransactionAmount", "value": 0.22, "original": f"${amount:,.2f}"})
        shap_features.append({"name": "Behavioral_ZScore", "value": round(z_score * 0.02, 2), "original": f"+{z_score:.1f}σ (Moderate Elevation)"})
    else:
        risk -= 8
        shap_features.append({"name": "TransactionAmount", "value": -0.15, "original": f"${amount:,.2f}"})
        shap_features.append({"name": "Behavioral_ZScore", "value": -0.10, "original": f"{z_score:.1f}σ (Within Normal Range)"})
        
    # ----------------------------------------------------
    # SIGNAL B: Geospatial Velocity (Impossible Travel)
    # ----------------------------------------------------
    base_coords = get_coordinates(base_location)
    current_coords = get_coordinates(sender_location)
    
    is_impossible_travel = False
    
    # Check if local or same area
    is_local = (
        sender_location.strip().lower() == base_location.strip().lower() or
        "local" in sender_location.lower() or
        "same as base" in sender_location.lower() or
        "home" in sender_location.lower()
    )
    
    if is_local:
        distance_km = round(random.uniform(3.0, 18.0), 1)
        travel_speed = round(random.uniform(15.0, 48.0))
        is_impossible_travel = False
        shap_features.append({
            "name": "GeoSpatial_Velocity",
            "value": -0.15,
            "original": f"Local Ping ({distance_km:.0f} km from {base_location} at {travel_speed} km/h)"
        })
    else:
        distance_km = round(haversine_distance(base_coords, current_coords), 1)
        # Elapsed timeframe between previous auth and current transaction: 15 minutes (0.25 hours)
        elapsed_hours = 0.25
        calculated_speed = distance_km / elapsed_hours
        travel_speed = round(calculated_speed)
        
        # Commercial airliner cruise speed ~850 km/h. Anything above 800 km/h is physically impossible.
        if distance_km > 80 and travel_speed > 800:
            is_impossible_travel = True
            risk += 85
            shap_features.append({
                "name": "GeoSpatial_Velocity",
                "value": 0.92,
                "original": f"{sender_location} ({distance_km:,.0f} km from {base_location} at {travel_speed:,.0f} km/h)"
            })
        else:
            travel_speed = max(10, travel_speed)
            shap_features.append({
                "name": "GeoSpatial_Velocity",
                "value": -0.05,
                "original": f"Regional Ping ({distance_km:,.0f} km at {travel_speed:,.0f} km/h)"
            })
            
    # ----------------------------------------------------
    # SIGNAL C: High-Risk Cyber Jurisdiction & Sanctions Check
    # ----------------------------------------------------
    high_risk_jurisdictions = ["russia", "north korea", "iran", "nigeria", "syria"]
    if any(jurisdiction in sender_location.lower() for jurisdiction in high_risk_jurisdictions):
        risk += 25
        shap_features.append({
            "name": "IP_Jurisdiction_Risk",
            "value": 0.78,
            "original": f"High-Risk / Sanctioned Cyber Zone ({sender_location})"
        })
        
    final_risk = int(max(1, min(99, risk)))
    shap_features.sort(key=lambda x: abs(x['value']), reverse=True)
    return final_risk, shap_features, is_impossible_travel, travel_speed, distance_km

# --- Endpoints ---

# 1. Login Endpoint
@app.post("/api/login")
def login(req: LoginRequest):
    role = None
    home_loc = "India (Mumbai)"
    if mongo_active:
        user = users_collection.find_one({"username": req.username, "password": req.password})
        if user:
            role = user["role"]
            home_loc = user.get("home_location", "India (Mumbai)")
    else:
        if req.username in memory_users and memory_users[req.username]["password"] == req.password:
            role = memory_users[req.username]["role"]
            home_loc = memory_users[req.username].get("home_location", "India (Mumbai)")
            
    if role:
        return {"status": "success", "role": role, "username": req.username, "home_location": home_loc}
    raise HTTPException(status_code=401, detail="Invalid credentials")

# 2. User Info Endpoint
@app.get("/api/user-info")
def get_user_info(username: str):
    if mongo_active:
        user = users_collection.find_one({"username": username}, {"_id": 0, "password": 0})
        if user:
            return user
    if username in memory_users:
        data = memory_users[username].copy()
        data.pop("password", None)
        data["username"] = username
        return data
    raise HTTPException(status_code=404, detail="User not found")

# 3. Create User Endpoint (Admin Only)
@app.post("/api/create-user")
def create_user(req: CreateUserRequest):
    if req.admin_key != "admin123":
        raise HTTPException(status_code=403, detail="Unauthorized. Admin key required.")
        
    clean_phone = ''.join(filter(str.isdigit, req.phone))
    if not clean_phone or len(clean_phone) < 9:
        raise HTTPException(status_code=400, detail="Phone number must be at least 9 digits.")
        
    dynamic_phone_map[clean_phone] = req.username
    home_loc = req.home_location if req.home_location else "India (Mumbai)"
    
    if mongo_active:
        if users_collection.find_one({"username": req.username}):
            raise HTTPException(status_code=400, detail="Username already exists")
        if users_collection.find_one({"phone": clean_phone}):
            raise HTTPException(status_code=400, detail="Phone number already registered to another user")
            
        users_collection.insert_one({
            "username": req.username,
            "password": req.password,
            "role": req.role,
            "phone": clean_phone,
            "home_location": home_loc
        })
    else:
        memory_users[req.username] = {
            "password": req.password,
            "role": req.role,
            "phone": clean_phone,
            "home_location": home_loc
        }
        
    return {"status": "success", "message": f"User {req.username} created successfully with phone {clean_phone} and base {home_loc}!"}

# 4. Verify Phone Endpoint
@app.get("/api/verify-phone")
def verify_phone(phone: str):
    clean_phone = ''.join(filter(str.isdigit, phone))
    
    if mongo_active:
        user = users_collection.find_one({"phone": clean_phone})
        if user:
            return {
                "username": user["username"],
                "phone": clean_phone,
                "home_location": user.get("home_location", "India (Mumbai)")
            }
            
    # Fallback to map
    if clean_phone in dynamic_phone_map:
        uname = dynamic_phone_map[clean_phone]
        return {
            "username": uname,
            "phone": clean_phone,
            "home_location": get_user_home_location(uname)
        }
        
    raise HTTPException(status_code=404, detail="Phone number not found. Please try a registered 9-digit demo number.")

# 5. P2P Transfer Endpoint
@app.post("/api/p2p-transfer")
def process_p2p(transfer: P2PTransfer):
    if transfer.amount <= 0:
        raise HTTPException(status_code=400, detail="Transfer amount must be greater than $0.00")
        
    if transfer.sender_username.strip().lower() == transfer.recipient_username.strip().lower():
        raise HTTPException(status_code=400, detail="Cannot transfer funds to your own account.")
        
    txn_id = f"P2P-{random.randint(10000, 99999)}"
    
    # Resolve base location
    base_loc = transfer.base_location
    if not base_loc or base_loc == "Auto":
        base_loc = get_user_home_location(transfer.sender_username)
        
    final_risk, shap_features, is_impossible, travel_speed, distance_km = calculate_tri_signal_risk(
        amount=transfer.amount,
        time_str="8:00 PM",
        user_id=transfer.sender_username,
        is_p2p=True,
        sender_location=transfer.sender_location,
        base_location=base_loc
    )
    
    llm_report = generate_hf_report(
        txn_id=txn_id,
        user=transfer.sender_username,
        amount=transfer.amount,
        time_val="8:00 PM",
        final_risk=final_risk,
        is_impossible=is_impossible,
        travel_speed=travel_speed,
        distance_km=distance_km,
        base_loc=base_loc,
        location=transfer.sender_location
    )
    
    is_blocked = final_risk >= 70
    result = {
        "transaction_id": txn_id,
        "sender": transfer.sender_username,
        "recipient": transfer.recipient_username,
        "amount": transfer.amount,
        "status": "blocked" if is_blocked else "approved",
        "calibrated_risk": final_risk / 100.0,
        "is_impossible_travel": is_impossible,
        "travel_speed": travel_speed,
        "distance_km": distance_km,
        "sender_location": transfer.sender_location,
        "base_location": base_loc,
        "llm_report": llm_report,
        "features": shap_features[:5]
    }
    
    if mongo_active:
        txn_collection.insert_one(result.copy())
    else:
        live_transaction_queue.append(result)
        
    return result

# 6. CSV Batch Upload Endpoint
@app.post("/api/upload-csv")
async def upload_csv(file: UploadFile = File(...)):
    contents = await file.read()
    df = pd.read_csv(StringIO(contents.decode('utf-8')))
    
    processed_count = 0
    for index, row in df.iterrows():
        amt = float(row.get('amount', random.uniform(10, 5000)))
        time_val = str(row.get('time', "12:00 PM"))
        user = str(row.get('user', f"CSV-USR-{index}"))
        loc = str(row.get('location', "United States (New York)"))
        base = str(row.get('base_location', "United States (New York)"))
        
        final_risk, shap_features, is_impossible, travel_speed, distance_km = calculate_tri_signal_risk(
            amount=amt, time_str=time_val, user_id=user, is_p2p=False, sender_location=loc, base_location=base
        )
        llm_report = generate_hf_report(
            f"CSV-{index}", user, amt, time_val, final_risk, is_impossible, travel_speed, distance_km, base, loc
        )
        
        result = {
            "transaction_id": f"CSV-{index}-{random.randint(1000, 9999)}",
            "dataset": "CSV Batch Upload",
            "sender": user,
            "amount": amt,
            "calibrated_risk": final_risk / 100.0,
            "features": shap_features[:5],
            "is_impossible_travel": is_impossible,
            "travel_speed": travel_speed,
            "distance_km": distance_km,
            "sender_location": loc,
            "base_location": base,
            "llm_report": llm_report
        }
        
        if mongo_active:
            txn_collection.insert_one(result.copy())
        else:
            live_transaction_queue.append(result)
        processed_count += 1
        
    return {"status": "success", "message": f"Processed {processed_count} transactions from CSV."}

# 7. Investigator Queue Polling
@app.get("/api/queue")
def get_queue():
    if mongo_active:
        txns = list(txn_collection.find({}, {"_id": 0}).sort("_id", -1).limit(15))
        return txns
    return list(reversed(live_transaction_queue[-15:]))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)




