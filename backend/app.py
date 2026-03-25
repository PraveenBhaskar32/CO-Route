import os
from flask import Flask, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from config import config
from models import db
from routes.auth import auth_bp
from routes.parking import parking_bp, booking_bp

def create_app(config_name='development'):
    """Application factory"""
    app = Flask(__name__)
    
    # Load configuration
    app.config.from_object(config[config_name])
    
    # Initialize extensions
    db.init_app(app)
    CORS(app)
    JWTManager(app)
    
    # Register blueprints
    app.register_blueprint(auth_bp)
    app.register_blueprint(parking_bp)
    app.register_blueprint(booking_bp)
    
    # Health check endpoint
    @app.route('/api/health', methods=['GET'])
    def health_check():
        return jsonify({'status': 'healthy', 'message': 'CO-Route API is running'}), 200
    
    # Error handlers
    @app.errorhandler(404)
    def not_found(error):
        return jsonify({'message': 'Resource not found'}), 404
    
    @app.errorhandler(500)
    def internal_error(error):
        return jsonify({'message': 'Internal server error'}), 500
    
    # Create database tables
    with app.app_context():
        db.create_all()
        
        # Seed sample data if database is empty
        if db.session.query(db.func.count(db.Model.registry.mappers[0].class_)).scalar() == 0:
            from models import ParkingSpot
            
            sample_spots = [
                ParkingSpot(
                    location='Downtown Parking Garage A',
                    address='123 Main Street, Downtown',
                    latitude=40.7128,
                    longitude=-74.0060,
                    price=5.50,
                    total_spots=50,
                    available_spots=25,
                    amenities='24/7 Security,CCTV,EV Charging',
                    rating=4.8
                ),
                ParkingSpot(
                    location='Midtown Parking Lot B',
                    address='456 Park Avenue, Midtown',
                    latitude=40.7580,
                    longitude=-73.9855,
                    price=3.75,
                    total_spots=100,
                    available_spots=45,
                    amenities='Covered,Valet Service',
                    rating=4.5
                ),
                ParkingSpot(
                    location='Airport Parking C',
                    address='789 Airport Road, Terminal 1',
                    latitude=40.7769,
                    longitude=-73.8740,
                    price=2.50,
                    total_spots=200,
                    available_spots=150,
                    amenities='Long-term Parking,Shuttle Service,Climate Controlled',
                    rating=4.2
                ),
                ParkingSpot(
                    location='Station Parking D',
                    address='321 Railroad Station, Platform A',
                    latitude=40.7505,
                    longitude=-73.9972,
                    price=4.00,
                    total_spots=75,
                    available_spots=30,
                    amenities='Near Station,Well-lit,Guard on Duty',
                    rating=4.6
                ),
                ParkingSpot(
                    location='Mall Parking E',
                    address='654 Shopping Center, Level B2',
                    latitude=40.7282,
                    longitude=-73.7949,
                    price=2.00,
                    total_spots=300,
                    available_spots=120,
                    amenities='Free with Purchase,Covered,Elevator Access',
                    rating=4.3
                ),
            ]
            
            for spot in sample_spots:
                db.session.add(spot)
            
            db.session.commit()
    
    return app

if __name__ == '__main__':
    app = create_app(os.getenv('FLASK_ENV', 'development'))
    app.run(debug=True, port=5000)
