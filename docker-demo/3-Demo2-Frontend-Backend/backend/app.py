from flask import Flask, jsonify
from flask_cors import CORS
from datetime import datetime
import os

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend communication

@app.route('/')
def hello():
    return jsonify({
        "message": "Hello from Backend API!",
        "service": "Flask Backend",
        "demo": "Demo 2 - Frontend + Backend",
        "container": os.getenv('HOSTNAME', 'unknown')
    })

@app.route('/api/users')
def get_users():
    return jsonify({
        "users": [
            {"id": 1, "name": "Alice", "role": "Developer"},
            {"id": 2, "name": "Bob", "role": "Designer"},
            {"id": 3, "name": "Charlie", "role": "Manager"}
        ],
        "count": 3
    })

@app.route('/api/time')
def get_time():
    return jsonify({
        "current_time": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "timezone": "Server Time",
        "timestamp": datetime.now().timestamp()
    })

@app.route('/api/health')
def health():
    return jsonify({
        "status": "healthy",
        "service": "backend",
        "version": "1.0"
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
