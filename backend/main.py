from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from database import SessionLocal, engine
import models, schemas
from datetime import datetime

# Create the database tables in MySQL
models.Base.metadata.create_all(bind=engine)

# Initialize the app (This fixes your ImportError)
app = FastAPI()

# Dependency to get the DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/api/events")
def create_event(event: schemas.EventCreate, db: Session = Depends(get_db)):
    db_event = models.Event(**event.dict())
    db.add(db_event)
    db.commit()
    db.refresh(db_event)
    return db_event

@app.post("/api/events/{event_id}/book")
def book_tickets(event_id: int, request: schemas.BookingRequest, db: Session = Depends(get_db)):
    event = db.query(models.Event).filter(models.Event.id == event_id).first()
    
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
        
    if event.date_time < datetime.now():
         raise HTTPException(status_code=400, detail="Cannot book past events")
         
    if request.tickets < 1:
        raise HTTPException(status_code=400, detail="Must book at least 1 ticket")
        
    if request.tickets > event.seats_available:
        raise HTTPException(status_code=400, detail="Not enough seats available")

    # The Math Transition: State Change
    event.seats_available -= request.tickets
    total_price = event.ticket_price * request.tickets
    
    new_booking = models.Booking(
        event_id=event.id,
        tickets_booked=request.tickets,
        total_price=total_price
    )
    db.add(new_booking)
    db.commit()
    
    return {"message": "Booking successful", "remaining_seats": event.seats_available}