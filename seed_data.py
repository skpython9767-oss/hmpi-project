from database import app, db, WaterBody, Parameter, Reading, Result
from datetime import datetime, date

with app.app_context():

    water_bodies = [
        WaterBody(
            waterbody_id=1,
            name="Mula River - Pune",
            location="Pune, India",
            description="Urban stretch near Pimpri-Chinchwad"
        ),
        WaterBody(
            waterbody_id=2,
            name="Mutha River - Pune",
            location="Pune, India",
            description="Downstream section near Pune city"
        ),
        WaterBody(
            waterbody_id=3,
            name="Pune Central Lake",
            location="Pune, India",
            description="Small reservoir near city center"
        ),
    ]

  
    parameters = [
        Parameter(parameter_id=1, name="Lead (Pb)",    unit="mg/L", ideal_value=0.01,  weighting_factor=0.30),
        Parameter(parameter_id=2, name="Cadmium (Cd)", unit="mg/L", ideal_value=0.003, weighting_factor=0.25),
        Parameter(parameter_id=3, name="Mercury (Hg)", unit="mg/L", ideal_value=0.001, weighting_factor=0.20),
        Parameter(parameter_id=4, name="Arsenic (As)", unit="mg/L", ideal_value=0.01,  weighting_factor=0.25),
    ]


    readings = [
        Reading(reading_id=1, waterbody_id=1, parameter_id=1, observed_value=0.018,  reading_date=date(2025,11,16)),
        Reading(reading_id=2, waterbody_id=1, parameter_id=2, observed_value=0.004,  reading_date=date(2025,11,16)),
        Reading(reading_id=3, waterbody_id=1, parameter_id=3, observed_value=0.0008, reading_date=date(2025,11,16)),

        Reading(reading_id=4, waterbody_id=2, parameter_id=1, observed_value=0.025,  reading_date=date(2025,11,15)),
        Reading(reading_id=5, waterbody_id=2, parameter_id=4, observed_value=0.012,  reading_date=date(2025,11,15)),

        Reading(reading_id=6, waterbody_id=3, parameter_id=1, observed_value=0.009,  reading_date=date(2025,11,14)),
        Reading(reading_id=7, waterbody_id=3, parameter_id=2, observed_value=0.002,  reading_date=date(2025,11,14)),
    ]


    results = [
        Result(
            result_id=1,
            waterbody_id=1,
            hmpi_score=158.0,
            status="Unhealthy",
            calculated_on=datetime(2025, 11, 16, 10, 30)
        ),
        Result(
            result_id=2,
            waterbody_id=2,
            hmpi_score=210.5,
            status="Hazardous",
            calculated_on=datetime(2025, 11, 15, 14, 20)
        ),
        Result(
            result_id=3,
            waterbody_id=3,
            hmpi_score=48.0,
            status="Good",
            calculated_on=datetime(2025, 11, 14, 9, 10)
        ),
    ]

    db.session.add_all(water_bodies)
    db.session.add_all(parameters)
    db.session.add_all(readings)
    db.session.add_all(results)

    db.session.commit()
    print("Dummy data successfully inserted into database!")
