# Heavy Metal Pollution Monitoring System - Setup Instructions

## New Feature: River Data Collection Form

A new form has been added to the Calculators page that allows users to submit river/area water quality data, which is stored in the database along with the calculated HMPI score.

## Installation Steps

1. **Install Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

2. **Initialize Database**
   The database will be automatically created when you run the application. The new `user_area_results` table will be created with the following columns:
   - id (Primary Key)
   - river_name
   - location
   - lead
   - cadmium
   - mercury
   - arsenic
   - hmpi_score (calculated automatically)
   - status (Good/Moderate/Unhealthy/Hazardous)
   - created_at (timestamp)

3. **Run the Application**
   ```bash
   python main.py
   ```

4. **Access the Application**
   - Main site: http://localhost:5000
   - Calculators page: http://localhost:5000/calculators
   - View submitted results: http://localhost:5000/view-results

## How It Works

### On the Calculators Page:

1. **Submit River Data Form** (Top section - saves to database)
   - Enter river name and location
   - Input concentrations for Lead, Cadmium, Mercury, and Arsenic
   - Click "Calculate HMPI"
   - Data is saved to `user_area_results` table
   - HMPI is calculated using the formula:
     ```
     HMPI = Σ(Ci/Si) × Wi × 100
     Where:
     - Ci = measured concentration
     - Si = WHO standard (Lead: 0.01, Cadmium: 0.003, Mercury: 0.001, Arsenic: 0.01)
     - Wi = weight factor (Lead: 0.25, Cadmium: 0.25, Mercury: 0.30, Arsenic: 0.20)
     ```
   - Status is determined:
     - Good: HMPI < 50
     - Moderate: HMPI 50-100
     - Unhealthy: HMPI 100-200
     - Hazardous: HMPI > 200

2. **Quick HMPI Calculator** (Bottom section - client-side only)
   - Original calculator that doesn't save to database
   - Instant results without page reload

### View Results Page:

- Navigate to `/view-results` to see all submitted data
- Table shows all entries with HMPI scores and status
- Sorted by most recent first

## Database Schema

```sql
CREATE TABLE user_area_results (
    id INTEGER PRIMARY KEY,
    river_name VARCHAR(255) NOT NULL,
    location VARCHAR(255) NOT NULL,
    lead NUMERIC(10, 4) NOT NULL,
    cadmium NUMERIC(10, 4) NOT NULL,
    mercury NUMERIC(10, 4) NOT NULL,
    arsenic NUMERIC(10, 4) NOT NULL,
    hmpi_score NUMERIC(10, 4) NOT NULL,
    status VARCHAR(50) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## Features

- ✅ Flask-WTF form with validation
- ✅ Automatic HMPI calculation
- ✅ Database storage with SQLAlchemy
- ✅ Status determination based on HMPI
- ✅ Flash messages for user feedback
- ✅ Form error handling
- ✅ Responsive design matching site theme
- ✅ View all submitted results page

## Notes

- Form validation ensures all fields are filled correctly
- Concentrations must be between 0 and 1000 mg/L
- HMPI calculation follows WHO standards
- All data persists in SQLite database (app.db)
- Theme toggle and other UI features remain functional
