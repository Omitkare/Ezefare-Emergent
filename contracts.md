# Ezefare Platform - Backend Integration Contracts

## Overview
This document outlines the API contracts, data models, and integration approach for the Ezefare B2B Corporate Transport Platform.

## API Endpoints

### 1. Contact Form Submission
**Endpoint:** `POST /api/contact`
**Purpose:** Handle contact form submissions from the Contact page
**Request Body:**
```json
{
  "name": "string",
  "email": "string",
  "phone": "string",
  "company": "string",
  "message": "string"
}
```
**Response:** `{ "success": true, "message": "Contact request received" }`

### 2. Demo Booking Submission
**Endpoint:** `POST /api/demo`
**Purpose:** Handle demo booking requests from the Book Demo page
**Request Body:**
```json
{
  "name": "string",
  "email": "string",
  "phone": "string",
  "company": "string",
  "employees": "string",
  "message": "string"
}
```
**Response:** `{ "success": true, "message": "Demo request scheduled" }`

### 3. Waitlist Signup
**Endpoint:** `POST /api/waitlist`
**Purpose:** Handle customer waitlist signups from the Customers page
**Request Body:**
```json
{
  "email": "string"
}
```
**Response:** `{ "success": true, "message": "Added to waitlist" }`

### 4. Get Contact Submissions
**Endpoint:** `GET /api/contact`
**Purpose:** Retrieve all contact form submissions (admin use)
**Response:** Array of contact submissions

### 5. Get Demo Requests
**Endpoint:** `GET /api/demo`
**Purpose:** Retrieve all demo booking requests (admin use)
**Response:** Array of demo requests

### 6. Get Waitlist
**Endpoint:** `GET /api/waitlist`
**Purpose:** Retrieve all waitlist signups (admin use)
**Response:** Array of waitlist entries

## Database Models

### ContactSubmission
```python
{
  "id": "uuid",
  "name": "string",
  "email": "string",
  "phone": "string",
  "company": "string",
  "message": "string",
  "created_at": "datetime",
  "status": "string" (new/contacted/resolved)
}
```

### DemoRequest
```python
{
  "id": "uuid",
  "name": "string",
  "email": "string",
  "phone": "string",
  "company": "string",
  "employees": "string",
  "message": "string",
  "created_at": "datetime",
  "status": "string" (pending/scheduled/completed)
}
```

### WaitlistEntry
```python
{
  "id": "uuid",
  "email": "string",
  "created_at": "datetime",
  "notified": "boolean"
}
```

## Mock Data Replacement

### Current Mock Data (mockData.js)
- Navigation links - **Static, no backend needed**
- Hero content - **Static, no backend needed**
- Business/Customer cards - **Static, no backend needed**
- Footer data - **Static, no backend needed**
- Features lists - **Static, no backend needed**

### Data Requiring Backend
1. **Contact Form** - Replace toast notification with actual API call
2. **Demo Booking Form** - Replace toast notification with actual API call
3. **Waitlist Form** - Replace with actual API call

## Frontend Integration Points

### Files to Update:
1. `/app/frontend/src/pages/Contact.jsx` - Line 17-23 (handleSubmit)
2. `/app/frontend/src/pages/BookDemo.jsx` - Line 23-29 (handleSubmit)
3. `/app/frontend/src/pages/Customers.jsx` - Line 32 (form submission)

### Integration Approach:
- Use axios for API calls
- Maintain current toast notifications for user feedback
- Add error handling for failed submissions
- Add loading states during submission
- Keep form reset on successful submission

## Backend Implementation Plan

1. **Create Models** (server.py)
   - ContactSubmission model with Pydantic
   - DemoRequest model with Pydantic
   - WaitlistEntry model with Pydantic

2. **Create Endpoints**
   - POST /api/contact
   - POST /api/demo
   - POST /api/waitlist
   - GET /api/contact
   - GET /api/demo
   - GET /api/waitlist

3. **Add Validation**
   - Email format validation
   - Required fields validation
   - Phone number format validation

4. **Error Handling**
   - Database connection errors
   - Validation errors
   - Duplicate email handling for waitlist

## Success Criteria
- ✅ All forms submit data to backend
- ✅ Data persists in MongoDB
- ✅ User receives success feedback
- ✅ Error handling works correctly
- ✅ Admin can retrieve submissions via API
