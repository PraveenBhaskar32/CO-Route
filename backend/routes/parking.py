from flask import Blueprint, request, jsonify
from models import db, ParkingSpot, Booking, User
from flask_jwt_extended import jwt_required, get_jwt_identity
from datetime import datetime
from sqlalchemy import and_, or_

parking_bp = Blueprint('parking', __name__, url_prefix='/api/parking')
booking_bp = Blueprint('bookings', __name__, url_prefix='/api/bookings')

# Parking Spots Routes

@parking_bp.route('/search', methods=['GET'])
def search_parking():
    try:
        location = request.args.get('location', '')
        availability = request.args.get('availability', '').lower() == 'true'
        min_price = request.args.get('minPrice', 0, type=float)
        max_price = request.args.get('maxPrice', 1000, type=float)
        
        query = ParkingSpot.query
        
        # Filter by location
        if location:
            query = query.filter(
                or_(
                    ParkingSpot.location.ilike(f'%{location}%'),
                    ParkingSpot.address.ilike(f'%{location}%')
                )
            )
        
        # Filter by availability
        if availability:
            query = query.filter(ParkingSpot.available_spots > 0)
        
        # Filter by price range
        query = query.filter(
            and_(
                ParkingSpot.price >= min_price,
                ParkingSpot.price <= max_price
            )
        )
        
        spots = query.all()
        
        return jsonify([spot.to_dict() for spot in spots]), 200
        
    except Exception as e:
        return jsonify({'message': str(e)}), 500

@parking_bp.route('/<spot_id>', methods=['GET'])
def get_parking_spot(spot_id):
    try:
        spot = ParkingSpot.query.get(spot_id)
        
        if not spot:
            return jsonify({'message': 'Parking spot not found'}), 404
        
        return jsonify({'spot': spot.to_dict()}), 200
        
    except Exception as e:
        return jsonify({'message': str(e)}), 500

@parking_bp.route('', methods=['GET'])
def get_all_parking_spots():
    try:
        spots = ParkingSpot.query.all()
        return jsonify([spot.to_dict() for spot in spots]), 200
        
    except Exception as e:
        return jsonify({'message': str(e)}), 500

# Booking Routes

@booking_bp.route('/create', methods=['POST'])
@jwt_required()
def create_booking():
    try:
        user_id = get_jwt_identity()
        data = request.get_json()
        
        # Validate input
        if not data or not all(k in data for k in ('parkingSpotId', 'startTime', 'endTime')):
            return jsonify({'message': 'Missing required fields'}), 400
        
        # Verify user exists
        user = User.query.get(user_id)
        if not user:
            return jsonify({'message': 'User not found'}), 404
        
        # Get parking spot
        parking_spot = ParkingSpot.query.get(data['parkingSpotId'])
        if not parking_spot:
            return jsonify({'message': 'Parking spot not found'}), 404
        
        # Check availability
        if parking_spot.available_spots <= 0:
            return jsonify({'message': 'No available spots'}), 409
        
        # Parse times
        start_time = datetime.fromisoformat(data['startTime'].replace('Z', '+00:00'))
        end_time = datetime.fromisoformat(data['endTime'].replace('Z', '+00:00'))
        
        # Calculate duration and price
        duration = (end_time - start_time).total_seconds() / 3600
        total_price = duration * parking_spot.price
        
        # Create booking
        booking = Booking(
            user_id=user_id,
            parking_spot_id=data['parkingSpotId'],
            start_time=start_time,
            end_time=end_time,
            total_price=total_price,
            status='confirmed'
        )
        
        # Update available spots
        parking_spot.available_spots -= 1
        
        db.session.add(booking)
        db.session.commit()
        
        return jsonify({
            'message': 'Booking created successfully',
            'booking': booking.to_dict()
        }), 201
        
    except ValueError as e:
        return jsonify({'message': f'Invalid datetime format: {str(e)}'}), 400
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': str(e)}), 500

@booking_bp.route('/<booking_id>', methods=['GET'])
@jwt_required()
def get_booking(booking_id):
    try:
        user_id = get_jwt_identity()
        booking = Booking.query.get(booking_id)
        
        if not booking:
            return jsonify({'message': 'Booking not found'}), 404
        
        if booking.user_id != user_id:
            return jsonify({'message': 'Unauthorized'}), 403
        
        return jsonify({'booking': booking.to_dict()}), 200
        
    except Exception as e:
        return jsonify({'message': str(e)}), 500

@booking_bp.route('/user/<user_id>', methods=['GET'])
@jwt_required()
def get_user_bookings(user_id):
    try:
        current_user_id = get_jwt_identity()
        
        if user_id != current_user_id:
            return jsonify({'message': 'Unauthorized'}), 403
        
        bookings = Booking.query.filter_by(user_id=user_id).all()
        
        return jsonify([booking.to_dict() for booking in bookings]), 200
        
    except Exception as e:
        return jsonify({'message': str(e)}), 500

@booking_bp.route('/<booking_id>/cancel', methods=['PUT'])
@jwt_required()
def cancel_booking(booking_id):
    try:
        user_id = get_jwt_identity()
        booking = Booking.query.get(booking_id)
        
        if not booking:
            return jsonify({'message': 'Booking not found'}), 404
        
        if booking.user_id != user_id:
            return jsonify({'message': 'Unauthorized'}), 403
        
        if booking.status == 'cancelled':
            return jsonify({'message': 'Booking already cancelled'}), 409
        
        # Update booking status
        booking.status = 'cancelled'
        
        # Restore available spots
        parking_spot = ParkingSpot.query.get(booking.parking_spot_id)
        if parking_spot:
            parking_spot.available_spots += 1
        
        db.session.commit()
        
        return jsonify({
            'message': 'Booking cancelled successfully',
            'booking': booking.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': str(e)}), 500
