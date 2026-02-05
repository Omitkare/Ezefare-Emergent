from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class ContactSubmissionCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    company: Optional[str] = None
    message: str

class ContactSubmission(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: Optional[str] = None
    company: Optional[str] = None
    message: str
    status: str = "new"
    created_at: datetime = Field(default_factory=datetime.utcnow)

class DemoRequestCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    company: str
    employees: str
    message: Optional[str] = None

class DemoRequest(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: str
    company: str
    employees: str
    message: Optional[str] = None
    status: str = "pending"
    created_at: datetime = Field(default_factory=datetime.utcnow)

class WaitlistEntryCreate(BaseModel):
    email: EmailStr

class WaitlistEntry(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: str
    notified: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)

class VendorPartnershipCreate(BaseModel):
    company_name: str
    owner_name: str
    contact_number: str
    email: EmailStr
    city: str
    office_address: str
    fleet_size: str
    gst_no: str
    vehicle_type: str
    operation_details: str

class VendorPartnership(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    company_name: str
    owner_name: str
    contact_number: str
    email: str
    city: str
    office_address: str
    fleet_size: str
    gst_no: str
    vehicle_type: str
    operation_details: str
    status: str = "pending"
    created_at: datetime = Field(default_factory=datetime.utcnow)

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Ezefare API - B2B Corporate Transport Platform"}

# Contact Form Endpoints
@api_router.post("/contact")
async def create_contact_submission(input: ContactSubmissionCreate):
    try:
        contact_dict = input.dict()
        contact_obj = ContactSubmission(**contact_dict)
        await db.contact_submissions.insert_one(contact_obj.dict())
        return {"success": True, "message": "Contact request received. We'll get back to you within 24 hours."}
    except Exception as e:
        logging.error(f"Error creating contact submission: {e}")
        raise HTTPException(status_code=500, detail="Failed to submit contact form")

@api_router.get("/contact", response_model=List[ContactSubmission])
async def get_contact_submissions():
    try:
        submissions = await db.contact_submissions.find().sort("created_at", -1).limit(100).to_list(100)
        return [ContactSubmission(**submission) for submission in submissions]
    except Exception as e:
        logging.error(f"Error fetching contact submissions: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch contact submissions")

# Demo Request Endpoints
@api_router.post("/demo")
async def create_demo_request(input: DemoRequestCreate):
    try:
        demo_dict = input.dict()
        demo_obj = DemoRequest(**demo_dict)
        await db.demo_requests.insert_one(demo_obj.dict())
        return {"success": True, "message": "Demo request received. Our team will contact you within 24 hours to schedule your demo."}
    except Exception as e:
        logging.error(f"Error creating demo request: {e}")
        raise HTTPException(status_code=500, detail="Failed to submit demo request")

@api_router.get("/demo", response_model=List[DemoRequest])
async def get_demo_requests():
    try:
        requests = await db.demo_requests.find().sort("created_at", -1).limit(100).to_list(100)
        return [DemoRequest(**request) for request in requests]
    except Exception as e:
        logging.error(f"Error fetching demo requests: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch demo requests")

# Waitlist Endpoints
@api_router.post("/waitlist")
async def create_waitlist_entry(input: WaitlistEntryCreate):
    try:
        # Check if email already exists
        existing = await db.waitlist_entries.find_one({"email": input.email})
        if existing:
            return {"success": True, "message": "You're already on our waitlist!"}
        
        waitlist_dict = input.dict()
        waitlist_obj = WaitlistEntry(**waitlist_dict)
        await db.waitlist_entries.insert_one(waitlist_obj.dict())
        return {"success": True, "message": "Successfully joined the waitlist! We'll notify you when we launch."}
    except Exception as e:
        logging.error(f"Error creating waitlist entry: {e}")
        raise HTTPException(status_code=500, detail="Failed to join waitlist")

@api_router.get("/waitlist", response_model=List[WaitlistEntry])
async def get_waitlist_entries():
    try:
        entries = await db.waitlist_entries.find().sort("created_at", -1).limit(100).to_list(100)
        return [WaitlistEntry(**entry) for entry in entries]
    except Exception as e:
        logging.error(f"Error fetching waitlist entries: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch waitlist entries")

# Vendor Partnership Endpoints
@api_router.post("/vendor-partnership")
async def create_vendor_partnership(input: VendorPartnershipCreate):
    try:
        vendor_dict = input.dict()
        vendor_obj = VendorPartnership(**vendor_dict)
        await db.vendor_partnerships.insert_one(vendor_obj.dict())
        return {"success": True, "message": "Partnership application received! Our team will review and contact you within 48 hours."}
    except Exception as e:
        logging.error(f"Error creating vendor partnership: {e}")
        raise HTTPException(status_code=500, detail="Failed to submit partnership application")

@api_router.get("/vendor-partnership", response_model=List[VendorPartnership])
async def get_vendor_partnerships():
    try:
        partnerships = await db.vendor_partnerships.find().sort("created_at", -1).limit(100).to_list(100)
        return [VendorPartnership(**partnership) for partnership in partnerships]
    except Exception as e:
        logging.error(f"Error fetching vendor partnerships: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch vendor partnerships")

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)