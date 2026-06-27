from flask import Flask, render_template
from database import conectar

app = Flask(__name__)

@app.route("/")
def inicio():

    conexion = conectar()

    print(" Conectado correctamente a MySQL")

    conexion.close()

    return render_template("index.html")

if __name__ == "__main__":
    app.run(debug=True)