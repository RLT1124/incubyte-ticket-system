from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from database import Base
import datetime

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    # FIX: Added length 255
    email = Column(String(255), unique=True, index=True)
    password_hash = Column(String(255))
    is_admin = Column(Boolean, default=False)

class Event(Base):
    __tablename__ = "events"
    id = Column(Integer, primary_key=True, index=True)
    # FIX: Added lengths to all String columns
    event_code = Column(String(50), unique=True, index=True)
    name = Column(String(255))
    venue = Column(String(255))
    category = Column(String(100))
    date_time = Column(DateTime)
    ticket_price = Column(Float)
    seats_available = Column(Integer)

class Booking(Base):
    __tablename__ = "bookings"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    event_id = Column(Integer, ForeignKey("events.id"))
    tickets_booked = Column(Integer)
    total_price = Column(Float)
    booking_time = Column(DateTime, default=datetime.datetime.utcnow)
    # FIX: Added length to status
    status = Column(String(50), default="confirmed")