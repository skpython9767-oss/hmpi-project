from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import Column, Integer, String, Text
from sqlalchemy.orm import DeclarativeBase, sessionmaker

DATABASE_URL = "sqlite:///./app.db"

class Base(DeclarativeBase):
	pass

app = Flask(__name__)
app.config["SQLALCHEMY_DATABASE_URI"] = DATABASE_URL
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
app.config['SECRET_KEY'] = '8BYkEfBA6O6donzWlSihBXox7C0sKR6b'

db = SQLAlchemy(model_class=Base)
db.init_app(app)

class WaterBody(Base):

	__tablename__ = "water_bodies"

	waterbody_id = Column(Integer, primary_key=True, index=True)
	name = Column(String(255), nullable=False)
	location = Column(String(255), nullable=False)
	description = Column(Text, nullable=True)

	def __repr__(self) -> str:
		return f"<WaterBody(id={self.waterbody_id!r}, name={self.name!r})>"


# --- Additional models (appended below existing code) ---------------------------------
# These follow your existing structure and are intentionally added after your code.
from sqlalchemy import ForeignKey, Numeric, Date, DateTime, func
from sqlalchemy.orm import relationship


class Parameter(Base):

	__tablename__ = "parameters"

	parameter_id = Column(Integer, primary_key=True, index=True)
	name = Column(String(255), nullable=False)
	unit = Column(String(50), nullable=False)
	ideal_value = Column(Numeric(precision=10, scale=4), nullable=False)
	weighting_factor = Column(Numeric(precision=10, scale=4), nullable=True)

	def __repr__(self) -> str:
		return f"<Parameter(id={self.parameter_id!r}, name={self.name!r})>"


class Reading(Base):

	__tablename__ = "readings"

	reading_id = Column(Integer, primary_key=True, index=True)
	waterbody_id = Column(Integer, ForeignKey("water_bodies.waterbody_id"), nullable=False)
	parameter_id = Column(Integer, ForeignKey("parameters.parameter_id"), nullable=False)
	observed_value = Column(Numeric(precision=10, scale=4), nullable=False)
	reading_date = Column(Date, nullable=False)

	# Relationships for convenient access
	waterbody = relationship("WaterBody", backref="readings")
	parameter = relationship("Parameter", backref="readings")

	def __repr__(self) -> str:
		return (
			f"<Reading(id={self.reading_id!r}, waterbody_id={self.waterbody_id!r}, "
			f"parameter_id={self.parameter_id!r}, observed_value={self.observed_value!r})>"
		)


class Result(Base):

	__tablename__ = "results"

	result_id = Column(Integer, primary_key=True, index=True)
	waterbody_id = Column(Integer, ForeignKey("water_bodies.waterbody_id"), nullable=False)
	hmpi_score = Column(Numeric(precision=10, scale=4), nullable=False)
	status = Column(String(50), nullable=False)
	calculated_on = Column(DateTime, server_default=func.now(), nullable=False)

	waterbody = relationship("WaterBody", backref="results")

	def __repr__(self) -> str:
		return f"<Result(id={self.result_id!r}, waterbody_id={self.waterbody_id!r}, hmpi={self.hmpi_score!r})>"


class UserAreaResult(db.Model):
	"""Model for storing user-submitted river/area water quality data and HMPI calculations."""
	
	__tablename__ = "user_area_results"
	
	id = Column(Integer, primary_key=True, index=True)
	river_name = Column(String(255), nullable=False)
	location = Column(String(255), nullable=False)
	lead = Column(Numeric(precision=10, scale=4), nullable=False)
	cadmium = Column(Numeric(precision=10, scale=4), nullable=False)
	mercury = Column(Numeric(precision=10, scale=4), nullable=False)
	arsenic = Column(Numeric(precision=10, scale=4), nullable=False)
	hmpi_score = Column(Numeric(precision=10, scale=4), nullable=False)
	status = Column(String(50), nullable=False)
	created_at = Column(DateTime, server_default=func.now(), nullable=False)
	
	def __repr__(self) -> str:
		return f"<UserAreaResult(id={self.id!r}, river={self.river_name!r}, hmpi={self.hmpi_score!r})>"


with app.app_context():
    db.create_all()
    print("database Creted")