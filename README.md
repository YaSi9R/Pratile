# GoPratle - Event Requirements Posting System

A full-stack application for posting event requirements and hiring Event Planners, Performers, and Crew members. Built with Next.js (frontend), Express + Node.js (backend), and MongoDB.

## Project Overview

This application implements a multi-step form where users can:
1. Enter basic event details (name, type, date/date range, location, venue)
2. Select who they want to hire (Event Planner, Performer, or Crew)
3. Complete type-specific questions based on their hiring selection
4. Submit the requirement to be stored in MongoDB

## Architecture

### Frontend (Next.js)
- **Location**: Root directory (`/app`, `/components`)
- **Framework**: Next.js 16 with React 19
- **Styling**: Tailwind CSS + shadcn/ui components
- **Form Handling**: React hooks with client-side validation
- **API Communication**: Fetch API to backend via Next.js Route Handlers

### Backend (Node.js + Express)
- **Location**: `/backend` directory
- **Framework**: Express.js
- **Database**: MongoDB Atlas (Cloud)
- **Features**: REST API endpoints for creating and retrieving requirements
- **Error Handling**: Comprehensive error handling and validation

### Database (MongoDB)
- **Host**: MongoDB Atlas (Cloud)
- **Collections**: 
  - `requirements` - Stores all event requirements with categorization by hiring type

## Setup Instructions

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- MongoDB Atlas account with a connection string

### Frontend Setup

1. **Environment Variables**
   - Add `BACKEND_API_URL` to your Vercel project environment variables
   - For local development, create `.env.local`:
     ```
     BACKEND_API_URL=http://localhost:5000
     ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```
   The frontend will be available at `http://localhost:3000`

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Environment Variables**
   Create a `.env` file in the `/backend` directory:
   ```
   MONGODB_URI=your_mongodb_atlas_connection_string
   PORT=5000
   NODE_ENV=development
   ```

4. **Run Backend Server**
   ```bash
   npm start
   ```
   The backend will be available at `http://localhost:5000`

   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

## API Endpoints

### Create Requirement
**POST** `/api/requirements`

Request body:
```json
{
  "eventName": "Wedding Ceremony",
  "eventType": "Wedding",
  "date": "2024-06-15",
  "dateRange": null,
  "location": "New York",
  "venue": "Grand Ballroom",
  "hiringType": "planner",
  "details": {
    "guestCount": "200",
    "budget": "50000"
  }
}
```

Response (201 Created):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "eventName": "Wedding Ceremony",
  "eventType": "Wedding",
  "date": "2024-06-15",
  "location": "New York",
  "venue": "Grand Ballroom",
  "hiringType": "planner",
  "details": {...},
  "createdAt": "2024-01-20T10:30:00Z",
  "updatedAt": "2024-01-20T10:30:00Z"
}
```

### Get Requirements
**GET** `/api/requirements?hiringType=planner`

Query parameters (optional):
- `hiringType` - Filter by hiring type: "planner", "performer", or "crew"

Response (200 OK):
```json
{
  "count": 5,
  "requirements": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "eventName": "Wedding Ceremony",
      ...
    }
  ]
}
```

### Get Single Requirement
**GET** `/api/requirements/:id`

Response (200 OK):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "eventName": "Wedding Ceremony",
  ...
}
```

## Form Flow

### Step 1: Event Details
- Event Name (text input)
- Event Type (dropdown: Wedding, Concert, Festival, Corporate, Other)
- Date Selection (single date or date range)
- Location (text input)
- Venue (optional text input)

### Step 2: Hiring Type Selection
- Event Planner (handles planning, coordination)
- Performer (musicians, entertainers, dancers)
- Crew (technical, setup, logistics)

### Step 3: Type-Specific Questions
Based on selected hiring type:

**Event Planner:**
- Guest Count
- Budget Range
- Special Requests

**Performer:**
- Performance Type
- Equipment Needed
- Performance Duration

**Crew:**
- Crew Type
- Skills Required
- Team Size

### Step 4: Review & Submit
- Review all entered information
- Submit to backend for storage in MongoDB

## Data Structure in MongoDB

### Requirements Collection
```javascript
{
  _id: ObjectId,
  eventName: String,
  eventType: String,
  date: Date,
  dateRange: {
    startDate: Date,
    endDate: Date
  },
  location: String,
  venue: String,
  hiringType: String, // "planner", "performer", or "crew"
  details: {
    // Fields vary based on hiringType
    // See form flow section above
  },
  createdAt: Date,
  updatedAt: Date
}
```

## Deployment

### Frontend Deployment (Vercel)

1. Push your code to GitHub
2. Import your GitHub repository in Vercel
3. Add environment variable: `BACKEND_API_URL` pointing to your deployed backend
4. Deploy

### Backend Deployment (Render, Railway, or similar)

1. Create account on Render, Railway, or your preferred Node.js hosting
2. Create a new Web Service
3. Connect your GitHub repository (backend folder)
4. Add environment variables:
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `PORT`: 5000 (or as required by hosting)
   - `NODE_ENV`: production

5. Deploy

## Testing the Application

1. Start the backend server: `cd backend && npm start`
2. In a new terminal, start the frontend: `npm run dev`
3. Navigate to `http://localhost:3000`
4. Fill out the form with test data
5. Check backend logs to see the request
6. Verify data was saved in MongoDB Atlas

## Development Notes

- The form prevents invalid submissions with client-side validation
- The backend validates all data before saving to MongoDB
- Errors are clearly communicated to the user
- All requirements are properly categorized by hiring type in the database
- CORS is configured to accept requests from the frontend

## Troubleshooting

**Backend won't connect to MongoDB:**
- Verify your connection string includes your username and password
- Check that MongoDB Atlas has your IP whitelisted
- Ensure your database user has proper permissions

**Frontend can't reach backend:**
- Make sure backend is running on port 5000
- Check `BACKEND_API_URL` environment variable is correct
- Verify CORS settings in backend are correct

**Form submission fails:**
- Check browser console for error messages
- Verify all required fields are filled
- Check backend logs for validation errors

## File Structure

```
.
├── app/
│   ├── api/
│   │   └── requirements/
│   │       └── route.ts (Next.js API routes)
│   ├── layout.tsx
│   ├── globals.css
│   └── page.tsx
├── components/
│   └── requirement-form.tsx (Multi-step form component)
├── backend/
│   ├── server.js (Express server)
│   ├── models/
│   │   └── Requirement.js (MongoDB schema)
│   ├── routes/
│   │   └── requirements.js (API routes)
│   ├── package.json
│   ├── .env.example
│   └── README.md
└── README.md (this file)
```

## Next Steps for Submission

1. **Setup MongoDB Atlas Connection**
   - Create a cluster in MongoDB Atlas
   - Generate a connection string
   - Add to backend `.env` file

2. **Test Locally**
   - Run both frontend and backend
   - Test the complete form flow
   - Verify data appears in MongoDB

3. **Deploy Frontend**
   - Push to GitHub
   - Deploy to Vercel with `BACKEND_API_URL` env var

4. **Deploy Backend**
   - Deploy to Render, Railway, or similar
   - Set MongoDB connection string in environment

5. **Create Screen Recording**
   - Show form flow from start to completion
   - Show API request/response in browser DevTools
   - Show data in MongoDB Atlas

6. **Submit**
   - Live frontend URL (Vercel)
   - GitHub repository link
   - 5-7 min screen recording

## Questions or Issues?

Check the troubleshooting section above or review the individual README files:
- Backend setup: `/backend/README.md`
- Form component: See comments in `/components/requirement-form.tsx`

---

**Assignment for**: GoPratle  
**Built with**: Next.js, Express.js, MongoDB, Tailwind CSS
