from flask import Flask, render_template, redirect, url_for, request, flash
from database import db, UserAreaResult
from forms import RiverDataForm
from decimal import Decimal

app = Flask(__name__)
app.config['SECRET_KEY'] = '8BYkEfBA6O6donzWlSihBXox7C0sKR6b'
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///./app.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db.init_app(app)


@app.route('/')
@app.route('/home')
def home():

    return render_template('home.html')


@app.route('/dashboard')
def dashboard():

    return render_template('dashboard.html')


@app.route('/awareness')
def awareness():

    return render_template('awareness.html')


@app.route('/calculators', methods=['GET', 'POST'])
def calculators():

    form = RiverDataForm()
    
    if form.validate_on_submit():

        river_name = form.river_name.data
        location = form.location.data
        lead = float(form.lead.data)
        cadmium = float(form.cadmium.data)
        mercury = float(form.mercury.data)
        arsenic = float(form.arsenic.data)

        standards = {
            'lead': 0.01,
            'cadmium': 0.003,
            'mercury': 0.001,
            'arsenic': 0.01
        }
        
        weights = {
            'lead': 0.25,
            'cadmium': 0.25,
            'mercury': 0.30,
            'arsenic': 0.20
        }
        
        # Calculate HMPI
        hmpi = 0
        hmpi += (lead / standards['lead']) * weights['lead'] * 100
        hmpi += (cadmium / standards['cadmium']) * weights['cadmium'] * 100
        hmpi += (mercury / standards['mercury']) * weights['mercury'] * 100
        hmpi += (arsenic / standards['arsenic']) * weights['arsenic'] * 100
        
        hmpi = round(hmpi, 2)
        
        if hmpi < 50:
            status = 'Good'
        elif hmpi < 100:
            status = 'Moderate'
        elif hmpi < 200:
            status = 'Unhealthy'
        else:
            status = 'Hazardous'
        
        new_result = UserAreaResult(
            river_name=river_name,
            location=location,
            lead=Decimal(str(lead)),
            cadmium=Decimal(str(cadmium)),
            mercury=Decimal(str(mercury)),
            arsenic=Decimal(str(arsenic)),
            hmpi_score=Decimal(str(hmpi)),
            status=status
        )
        
        db.session.add(new_result)
        db.session.commit()
        
        flash(f'HMPI calculated successfully! Score: {hmpi} - Status: {status}', 'success')
        return redirect(url_for('calculators'))
    
    return render_template('calculators.html', form=form)


@app.route('/reports')
def reports():
    """Reports page route."""
    return render_template('reports.html')


@app.route('/profiles')
def profiles():
    """Profiles page route."""
    return render_template('profiles.html')


@app.route('/about')
def about():
    """About page route."""
    return render_template('about.html')


@app.route('/view-results')
def view_results():
    results = UserAreaResult.query.order_by(UserAreaResult.created_at.desc()).all()
    return render_template('view_results.html', results=results)


if __name__ == '__main__':
    with app.app_context():
        db.create_all()
        print("✓ Database tables initialized")
    
    app.run(debug=True)
