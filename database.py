import mysql.connector


def conectar():

    conexion = mysql.connector.connect(
        host="localhost",
        user="root",
        password="root",
        database="progreso_futbol"
    )

    return conexion


def guardar_entrenamiento(datos):

    try:

        conexion = conectar()

        cursor = conexion.cursor()

        sql = """
        INSERT INTO entrenamientos
        (fecha, minutos, saltos, peso, estado, observaciones)
        VALUES (%s, %s, %s, %s, %s, %s)
        """

        valores = (
            datos["fecha"],
            datos["minutos"],
            datos["saltos"],
            datos["peso"],
            datos["estado"],
            datos["observaciones"]
        )

        cursor.execute(sql, valores)

        conexion.commit()

        print("Registro guardado correctamente en MySQL")

        cursor.close()
        conexion.close()

    except Exception as e:

        print("ERROR AL GUARDAR EN MYSQL:")
        print(e)