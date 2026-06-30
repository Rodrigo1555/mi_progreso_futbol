from flask import Flask, render_template, request, jsonify
from database import guardar_entrenamiento

app = Flask(__name__)


@app.route("/")
def inicio():
    return render_template("index.html")


@app.route("/guardar", methods=["POST"])
def guardar():

    datos = request.get_json()

    guardar_entrenamiento(datos)

    return jsonify({
        "mensaje": "Entrenamiento guardado correctamente"
    })


if __name__ == "__main__":
    app.run(debug=True)