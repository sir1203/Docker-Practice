import os
import time
from flask import Flask, render_template, request, jsonify
from flask_mysqldb import MySQL

app = Flask(__name__)

# -------------------------------
# MySQL Configuration
# -------------------------------

app.config['MYSQL_HOST'] = os.environ['MYSQL_HOST']
app.config['MYSQL_USER'] = os.environ['MYSQL_USER']
app.config['MYSQL_PASSWORD'] = os.environ['MYSQL_PASSWORD']
app.config['MYSQL_DB'] = os.environ['MYSQL_DB']

mysql = MySQL(app)

# -------------------------------
# Wait for MySQL to be Ready
# -------------------------------

def wait_for_db():
    for i in range(10):  # try 10 times
        try:
            with app.app_context():
                conn = mysql.connection
                cur = conn.cursor()
                cur.execute("SELECT 1")
                cur.close()
                print("✅ MySQL is ready!")
                return
        except Exception as e:
            print("⏳ Waiting for MySQL...")
            time.sleep(3)
    raise Exception("❌ Could not connect to MySQL after multiple attempts.")

# -------------------------------
# Initialize Database
# -------------------------------

def init_db():
    with app.app_context():
        cur = mysql.connection.cursor()
        cur.execute('''
        CREATE TABLE IF NOT EXISTS messages (
            id INT AUTO_INCREMENT PRIMARY KEY,
            message TEXT
        );
        ''')
        mysql.connection.commit()
        cur.close()
        print("✅ Table created successfully")

# -------------------------------
# Routes
# -------------------------------

@app.route('/')
def hello():
    cur = mysql.connection.cursor()
    cur.execute('SELECT message FROM messages')
    messages = cur.fetchall()
    cur.close()
    return render_template('index.html', messages=messages)

@app.route('/submit', methods=['POST'])
def submit():
    new_message = request.form.get('new_message')
    cur = mysql.connection.cursor()
    cur.execute('INSERT INTO messages (message) VALUES (%s)', [new_message])
    mysql.connection.commit()
    cur.close()
    return jsonify({'message': new_message})

# -------------------------------
# Run Application
# -------------------------------

if __name__ == '__main__':
    wait_for_db()
    init_db()
    app.run(host='0.0.0.0', port=5000)