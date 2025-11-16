from flask_wtf import FlaskForm
from wtforms import StringField, FloatField, SubmitField
from wtforms.validators import DataRequired, NumberRange, Length


class RiverDataForm(FlaskForm):
    """Form for collecting river water quality data."""
    
    river_name = StringField(
        'River Name',
        validators=[
            DataRequired(message='River name is required'),
            Length(min=2, max=255, message='River name must be between 2 and 255 characters')
        ],
        render_kw={'placeholder': 'e.g., Yamuna River'}
    )
    
    location = StringField(
        'Location',
        validators=[
            DataRequired(message='Location is required'),
            Length(min=2, max=255, message='Location must be between 2 and 255 characters')
        ],
        render_kw={'placeholder': 'e.g., New Delhi, Sector 15'}
    )
    
    lead = FloatField(
        'Lead (Pb) Concentration (mg/L)',
        validators=[
            DataRequired(message='Lead concentration is required'),
            NumberRange(min=0, max=1000, message='Lead concentration must be between 0 and 1000 mg/L')
        ],
        render_kw={'placeholder': '0.015', 'step': '0.001'}
    )
    
    cadmium = FloatField(
        'Cadmium (Cd) Concentration (mg/L)',
        validators=[
            DataRequired(message='Cadmium concentration is required'),
            NumberRange(min=0, max=1000, message='Cadmium concentration must be between 0 and 1000 mg/L')
        ],
        render_kw={'placeholder': '0.005', 'step': '0.001'}
    )
    
    mercury = FloatField(
        'Mercury (Hg) Concentration (mg/L)',
        validators=[
            DataRequired(message='Mercury concentration is required'),
            NumberRange(min=0, max=1000, message='Mercury concentration must be between 0 and 1000 mg/L')
        ],
        render_kw={'placeholder': '0.002', 'step': '0.0001'}
    )
    
    arsenic = FloatField(
        'Arsenic (As) Concentration (mg/L)',
        validators=[
            DataRequired(message='Arsenic concentration is required'),
            NumberRange(min=0, max=1000, message='Arsenic concentration must be between 0 and 1000 mg/L')
        ],
        render_kw={'placeholder': '0.012', 'step': '0.001'}
    )
    
    submit = SubmitField('Calculate HMPI')
