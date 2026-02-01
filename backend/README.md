# GoPratle Backend API

This is the backend API for GoPratle, a platform for posting event requirements and finding event planners, performers, and crew members.

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## Installation

1. Clone the repository
2. Navigate to the backend directory:
   ```bash
   cd backend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

5. Configure your MongoDB connection in `.env`:
   ```
   MONGODB_URI=mongodb://localhost:27017/gopratle
   ```

## Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will run on `http://localhost:5000` by default.

## API Endpoints

### Create a Requirement (POST)
```
POST /api/requirements
Content-Type: application/json

{
  "eventName": "Annual Company Gala",
  "eventType": "corporate",
  "date": "2024-12-31",
  "dateRangeEnd": "2024-12-31",
  "location": "New York, NY",
  "venue": "Grand Ballroom at The Plaza",
  "hiringType": "planner",
  "plannerSpecifics": {
    "budgetRange": "25k-50k",
    "teamSize": "5"
  }
}
```

**Response (201 Created):**
```json
{
  "id": "507f1f77bcf86cd799439011",
  "message": "Requirement posted successfully",
  "data": { ... }
}
```

### Get All Requirements (GET)
```
GET /api/requirements?hiringType=planner&status=active&page=1&limit=10
```

**Response (200 OK):**
```json
{
  "data": [ ... ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "pages": 5
  }
}
```

### Get Requirement by ID (GET)
```
GET /api/requirements/:id
```

**Response (200 OK):**
```json
{
  "data": { ... }
}
```

### Update Requirement (PUT)
```
PUT /api/requirements/:id
Content-Type: application/json

{
  "status": "filled",
  "plannerSpecifics": { ... }
}
```

### Delete Requirement (DELETE)
```
DELETE /api/requirements/:id
```

### Get Statistics (GET)
```
GET /api/requirements/stats/by-type
```

**Response:**
```json
{
  "data": [
    { "_id": "planner", "count": 25 },
    { "_id": "performer", "count": 18 },
    { "_id": "crew", "count": 12 }
  ]
}
```

## Database Schema

### Requirement Model

- `eventName` (String, required): Name of the event
- `eventType` (String, required): Type of event (wedding, corporate, birthday, concert, festival, conference, other)
- `date` (Date, required): Event date
- `dateRangeEnd` (Date, optional): End date if multi-day event
- `location` (String, required): Event location
- `venue` (String, optional): Specific venue name
- `hiringType` (String, required, indexed): Type of hire (planner, performer, crew)
- `plannerSpecifics` (Object): Event planner specific fields
  - `budgetRange` (String): Budget range
  - `teamSize` (Number): Size of planning team needed
- `performerSpecifics` (Object): Performer specific fields
  - `performanceType` (String): Type of performance
  - `duration` (Number): Duration in hours
- `crewSpecifics` (Object): Crew specific fields
  - `crewRole` (String): Role type
  - `experience` (String): Experience level (entry, intermediate, expert)
- `status` (String): Status (active, filled, cancelled) - default: active
- `submittedAt` (Date): When requirement was submitted
- `createdAt` (Date): Created timestamp
- `updatedAt` (Date): Last updated timestamp

## Indexing

The database includes the following indexes for optimal performance:
- Text index on `eventName` and `location` for search
- Compound index on `hiringType` and `status` for filtering

## Error Handling

All errors are returned in the following format:
```json
{
  "error": "Error message here"
}
```

## Testing the API

You can test the API using:
- cURL
- Postman
- Thunder Client
- Any REST client

Example with cURL:
```bash
curl -X POST http://localhost:5000/api/requirements \
  -H "Content-Type: application/json" \
  -d '{
    "eventName": "Test Event",
    "eventType": "wedding",
    "date": "2024-12-31",
    "location": "New York, NY",
    "hiringType": "planner"
  }'
```

## Deployment

For production deployment, consider:
1. Using MongoDB Atlas for cloud database
2. Deploying to Heroku, Railway, or similar platforms
3. Setting up proper environment variables
4. Enabling CORS for your frontend domain
5. Adding authentication and authorization
6. Implementing rate limiting
7. Adding request validation middleware

## Support

For issues or questions, please open an issue in the repository.
