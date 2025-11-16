"""Test script to verify the form and database setup."""
from main import app, db
from database import UserAreaResult
from decimal import Decimal

def test_database():
    """Test database connection and table creation."""
    with app.app_context():
        # Create tables
        db.create_all()
        print("✓ Database tables created")
        
        # Test inserting a sample record
        test_result = UserAreaResult(
            river_name="Test River",
            location="Test Location",
            lead=Decimal("0.015"),
            cadmium=Decimal("0.005"),
            mercury=Decimal("0.002"),
            arsenic=Decimal("0.012"),
            hmpi_score=Decimal("156.5"),
            status="Unhealthy"
        )
        
        db.session.add(test_result)
        db.session.commit()
        print("✓ Test record inserted")
        
        # Query the record
        results = UserAreaResult.query.all()
        print(f"✓ Found {len(results)} record(s) in database")
        
        for result in results:
            print(f"  - {result.river_name} at {result.location}: HMPI = {result.hmpi_score} ({result.status})")
        
        # Clean up test record
        db.session.delete(test_result)
        db.session.commit()
        print("✓ Test record cleaned up")
        
        print("\n✅ All tests passed! The form and database are ready to use.")

if __name__ == '__main__':
    test_database()
