import sys
import os
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from fastapi.testclient import TestClient
from main import app
from database import Base, engine, SessionLocal
from models import Event
from datetime import datetime, timedelta

client = TestClient(app)

# ... (keep the rest of your test function exactly the same) ...



from fastapi.testclient import TestClient
from main import app
from database import Base, engine, SessionLocal
from models import Event
from datetime import datetime, timedelta

client = TestClient(app)

def test_booking_exceeds_available_seats():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    
    # Create an event with 10 seats in the future
    future_date = datetime.now() + timedelta(days=1)
    event = Event(event_code="TEST1", name="Test", venue="V", category="C", date_time=future_date, ticket_price=100.0, seats_available=10)
    db.add(event)
    db.commit()
    db.refresh(event)
    
    # Attempt to book 11 seats (Math violation)
    response = client.post(f"/api/events/{event.id}/book", json={"tickets": 11})
    
    # Assertion
    assert response.status_code == 400
    assert response.json()["detail"] == "Not enough seats available"
    
    # Cleanup
    db.delete(event)
    db.commit()
    db.close()