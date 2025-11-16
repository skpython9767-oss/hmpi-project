"""Initialize the database with all tables."""
from database import app, db

with app.app_context():
    # Create all tables
    db.create_all()
    print("✓ Database tables created successfully!")
    print("✓ user_area_results table is ready to store data")

if __name__ == '__main__':
    pass
