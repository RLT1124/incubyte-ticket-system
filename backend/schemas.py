from pydantic import BaseModel
from datetime import datetime

class EventBase(BaseModel):
    event_code: str
    name: str
    venue: str
    category: str
    date_time: datetime
    ticket_price: float
    seats_available: int

class EventCreate(EventBase):
    pass

class BookingRequest(BaseModel):
    tickets: int