from flask import Flask, jsonify, request
from flask_cors import CORS
import psycopg2
from psycopg2.extras import RealDictCursor
import time
import os

app = Flask(__name__)
CORS(app)

# Database configuration
DB_CONFIG = {
    'host': 'db',
    'database': 'college_db',
    'user': 'postgres',
    'password': 'postgres123'
}

def get_db_connection():
    """Create database connection with retry logic"""
    max_retries = 5
    retry_delay = 2
    
    for attempt in range(max_retries):
        try:
            conn = psycopg2.connect(**DB_CONFIG)
            return conn
        except psycopg2.OperationalError as e:
            if attempt < max_retries - 1:
                print(f"Database connection failed. Retrying in {retry_delay} seconds...")
                time.sleep(retry_delay)
            else:
                raise e

def init_db():
    """Initialize database with students table"""
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        
        # Create students table
        cur.execute('''
            CREATE TABLE IF NOT EXISTS students (
                id SERIAL PRIMARY KEY,
                name VARCHAR(100) NOT NULL,
                email VARCHAR(100) UNIQUE NOT NULL,
                course VARCHAR(100) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        ''')
        
        conn.commit()
        cur.close()
        conn.close()
        print("Database initialized successfully!")
        return True
    except Exception as e:
        print(f"Error initializing database: {e}")
        return False

# Initialize database on startup
init_db()

@app.route('/')
def home():
    return jsonify({
        "message": "Full Stack Docker Demo - Backend API",
        "demo": "Demo 3 - Frontend + Backend + Database",
        "services": {
            "frontend": "Nginx on port 8080",
            "backend": "Flask on port 5000",
            "database": "PostgreSQL"
        },
        "container": os.getenv('HOSTNAME', 'unknown')
    })

@app.route('/api/health')
def health():
    return jsonify({
        "status": "healthy",
        "service": "backend",
        "database": "connected" if check_db_connection() else "disconnected"
    })

@app.route('/api/db-status')
def db_status():
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute('SELECT version();')
        version = cur.fetchone()[0]
        cur.close()
        conn.close()
        
        return jsonify({
            "status": "connected",
            "database": "PostgreSQL",
            "version": version,
            "host": DB_CONFIG['host'],
            "database_name": DB_CONFIG['database']
        })
    except Exception as e:
        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500

@app.route('/api/students', methods=['GET'])
def get_students():
    try:
        conn = get_db_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)
        cur.execute('SELECT * FROM students ORDER BY id DESC')
        students = cur.fetchall()
        cur.close()
        conn.close()
        
        return jsonify({
            "students": students,
            "count": len(students)
        })
    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 500

@app.route('/api/students', methods=['POST'])
def add_student():
    try:
        data = request.get_json()
        name = data.get('name')
        email = data.get('email')
        course = data.get('course')
        
        if not all([name, email, course]):
            return jsonify({
                "error": "Missing required fields"
            }), 400
        
        conn = get_db_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)
        cur.execute(
            'INSERT INTO students (name, email, course) VALUES (%s, %s, %s) RETURNING *',
            (name, email, course)
        )
        new_student = cur.fetchone()
        conn.commit()
        cur.close()
        conn.close()
        
        return jsonify({
            "message": "Student added successfully",
            "student": new_student
        }), 201
    except psycopg2.IntegrityError:
        return jsonify({
            "error": "Student with this email already exists"
        }), 400
    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 500

@app.route('/api/students/<int:student_id>', methods=['DELETE'])
def delete_student(student_id):
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute('DELETE FROM students WHERE id = %s', (student_id,))
        conn.commit()
        deleted_count = cur.rowcount
        cur.close()
        conn.close()
        
        if deleted_count > 0:
            return jsonify({
                "message": "Student deleted successfully"
            })
        else:
            return jsonify({
                "error": "Student not found"
            }), 404
    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 500

@app.route('/api/students', methods=['DELETE'])
def clear_students():
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute('DELETE FROM students')
        deleted_count = cur.rowcount
        conn.commit()
        cur.close()
        conn.close()
        
        return jsonify({
            "message": f"All students deleted successfully",
            "deleted_count": deleted_count
        })
    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 500

@app.route('/api/stats')
def get_stats():
    try:
        conn = get_db_connection()
        cur = conn.cursor(cursor_factory=RealDictCursor)
        
        # Get total students
        cur.execute('SELECT COUNT(*) as total FROM students')
        total = cur.fetchone()['total']
        
        # Get students by course
        cur.execute('SELECT course, COUNT(*) as count FROM students GROUP BY course')
        by_course = cur.fetchall()
        
        cur.close()
        conn.close()
        
        return jsonify({
            "total_students": total,
            "by_course": by_course,
            "database": "PostgreSQL",
            "status": "operational"
        })
    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 500

def check_db_connection():
    """Check if database connection is working"""
    try:
        conn = get_db_connection()
        conn.close()
        return True
    except:
        return False

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
