from flask import Flask, request, render_template, redirect, session, jsonify, url_for

import sqlite3

def create_db():
    connection = sqlite3.connect("database.db")
    cursor = connection.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS users(
            id INTEGER PRIMARY KEY,
            name TEXT,
            email TEXT UNIQUE NOT NULL,
            age INTEGER,
            sex TEXT
        )"""
    )

    connection.commit()
    connection.close()

app = Flask(__name__)

app.json.sort_keys = False

app.secret_key = 'my_secret_key_793_kgR'

rec_email = "Admin@example.com"
rec_password = "@_LEEF_Center26"

create_db()


@app.route('/')
def home():
    return render_template("index.html")


@app.route('/login', methods=['GET', 'POST'])
def auth():
    if request.method == 'POST':
        data = request.get_json()

        email = data.get("email")
        password = data.get("password")

        if email == rec_email and password == rec_password:
            session["email"] = email

            return jsonify({"status": "success", "message": "Login successful! Redirecting...", "redirect": url_for('dash_board')}), 200
            
        return jsonify({"status": "error", "message": "Invalid credentials"}), 401

    return render_template("login.html")


@app.route('/dashboard')
def dash_board():
    if "email" in session:
        return render_template("users.html")

    return redirect(url_for('auth'))


@app.route('/users', methods=['GET','POST'])
def add_user():
    if "email" in session:
        if request.method == 'POST':

            data = request.get_json()

            name = data.get("name")
            email = data.get("email")
            age = data.get("age")
            sex = data.get("sex")


            connection = sqlite3.connect("database.db")
            cursor = connection.cursor()

            try:
                cursor.execute("INSERT INTO users(name, email, age, sex) VALUES(?, ?, ?, ?)", (name, email, age, sex))

                connection.commit()
                cursor.execute("SELECT * FROM users WHERE email=?", (email,))
                row = cursor.fetchone()

                connection.close()

                if row:
                    return jsonify({"status": "success", "message": "User created successfully"}), 201

                return jsonify({"status": "error", "message": "Failed to create user"}), 400

            except sqlite3.IntegrityError:
                connection.close()

                return jsonify({"status": "error", "message": "User with this email exists"}), 409
                
        else:
            connection = sqlite3.connect("database.db")
            cursor = connection.cursor()

            cursor.execute("SELECT * FROM users")
            rows = cursor.fetchall()

            connection.commit()
            connection.close()

            if rows:
                dic_list = [{"id":row[0], "name":row[1], "email":row[2], "age":row[3], "sex":row[4]} for row in rows]
                return jsonify(dic_list), 200

            return jsonify({"status": "error", "message": "No user found"}), 400

    return redirect(url_for('auth'))


@app.route('/users/<int:user_id>', methods=['GET','PATCH', 'DELETE'])
def update_delete_user(user_id):
    if request.method == 'PATCH':

        data = request.get_json()

        connection = sqlite3.connect("database.db")
        cursor = connection.cursor()

        for key in data:
            cursor.execute(f"UPDATE users SET {key}=? WHERE id=?", (data[key], user_id))

        connection.commit()
        connection.close()

        return jsonify({"status": "success", "message": "User updated successfully"}), 200

    elif request.method == 'DELETE':
        connection = sqlite3.connect("database.db")
        cursor = connection.cursor()

        cursor.execute("DELETE FROM users WHERE id=?", (user_id,))

        connection.commit()
        connection.close()

        return jsonify({"status": "success", "message": "User deleted successfully"}), 200

    else:
        connection = sqlite3.connect("database.db")
        cursor = connection.cursor()

        cursor.execute("SELECT * FROM users where id=?", (user_id,))
        row = cursor.fetchone()

        if row:
            connection.close()

            dic_list = {"id":row[0], "name":row[1], "email":row[2], "age":row[3], "sex":row[4]}
            return jsonify(dic_list), 200

        return jsonify({"status": "error", "message": "User not found"}), 400


@app.route('/logout')
def log_out():
    session.clear()

    return redirect(url_for('auth'))


if __name__ == '__main__':
    app.run()
