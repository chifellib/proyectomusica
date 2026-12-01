import json
import os
import sqlite3
from http.server import HTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlparse

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "musica.db")

CANCIONES_INICIALES = [
    ("Rock", "Yellow", "Coldplay", "Guy Berryman, Jonny Buckland, Will Champion, Chris Martin", "2000-06-26", "Parachutes", "4.115.000.000"),
    ("Rock", "Every Breath You Take", "The Police", "Sting", "1983-05-20", "Synchronicity", "3.905.000.000"),
    ("Rock", "Bohemian Rhapsody", "Queen", "Freddie Mercury", "1975-10-31", "A Night at the Opera", "3.349.000.000"),
    ("Pop", "Blinding Lights", "The Weeknd", "Abel Tesfaye, Ahmad Balshe, Jason Quenneville, Max Martin, Oscar Holter", "2019-11-29", "After Hours", "5.701.000.000"),
    ("Pop", "Shape of You", "Ed Sheeran", "Ed Sheeran, Steve Mac, Johnny McDaid", "2017-01-06", "÷ (Divide)", "5.210.000.000"),
    ("Pop", "As It Was", "Harry Styles", "Harry Styles, Thomas Hull, Tyler Johnson", "2022-04-01", "Harry's House", "4.735.000.000"),
    ("Reggaetón", "Despacito", "Luis Fonsi, Daddy Yankee", "Luis Rodríguez, Erika Ender, Ramón Ayala", "2017-01-13", "Vida", "2.256.000.000"),
    ("Reggaetón", "DÁKITI", "Bad Bunny, Jhayco", "Benito Martínez, Jesús Nieves, Marco Masís (Tainy)", "2020-10-30", "El Último Tour del Mundo", "2.180.000.000"),
    ("Reggaetón", "Me Porto Bonito", "Bad Bunny, Chencho Corleone", "Benito Martínez, Orlando Valle, Marco Masís (Tainy)", "2022-05-06", "Un Verano Sin Ti", "2.040.000.000"),
    ("Música Clásica", "Clair de lune", "Claude Debussy (intérprete: Hayato Sumino)", "Claude Debussy", "1905", "Suite bergamasque, L. 75", "648.000.000"),
    ("Música Clásica", "Comptine d'un autre été: L'après-midi", "Yann Tiersen (intérprete: Dalal)", "Yann Tiersen", "2001", "Amélie (Banda sonora)", "625.000.000"),
    ("Música Clásica", "Nuvole Bianche", "Ludovico Einaudi", "Ludovico Einaudi", "2004", "Una Mattina", "445.000.000"),
]


def obtener_conexion():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def inicializar_bd():
    conn = obtener_conexion()
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS canciones (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            genero TEXT NOT NULL,
            cancion TEXT NOT NULL,
            autor TEXT NOT NULL,
            compositores TEXT NOT NULL,
            fecha_lanzamiento TEXT NOT NULL,
            album TEXT NOT NULL,
            reproducciones TEXT NOT NULL
        )
    """)
    cursor.execute("SELECT COUNT(*) FROM canciones")
    if cursor.fetchone()[0] == 0:
        cursor.executemany("""
            INSERT INTO canciones (
                genero, cancion, autor, compositores,
                fecha_lanzamiento, album, reproducciones
            ) VALUES (?, ?, ?, ?, ?, ?, ?)
        """, CANCIONES_INICIALES)
    conn.commit()
    conn.close()


class ManejadorCRUD(SimpleHTTPRequestHandler):
    def enviar_json(self, datos, estado=200):
        cuerpo = json.dumps(datos, ensure_ascii=False).encode("utf-8")
        self.send_response(estado)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(cuerpo)))
        self.end_headers()
        self.wfile.write(cuerpo)

    def leer_json(self):
        largo = int(self.headers.get("Content-Length", 0))
        cuerpo = self.rfile.read(largo).decode("utf-8")
        return json.loads(cuerpo) if cuerpo else {}

    def obtener_id_ruta(self, ruta):
        partes = ruta.strip("/").split("/")
        if len(partes) == 3 and partes[0] == "api" and partes[1] == "canciones":
            try:
                return int(partes[2])
            except ValueError:
                return None
        return None

    def do_GET(self):
        ruta = urlparse(self.path).path

        if ruta == "/":
            self.path = "/frame.html"
            return super().do_GET()

        if ruta == "/api/canciones":
            conn = obtener_conexion()
            filas = conn.execute("SELECT * FROM canciones ORDER BY id ASC").fetchall()
            conn.close()
            self.enviar_json([dict(f) for f in filas])
            return

        return super().do_GET()

    def do_POST(self):
        ruta = urlparse(self.path).path
        if ruta != "/api/canciones":
            self.enviar_json({"error": "Ruta no encontrada"}, 404)
            return

        datos = self.leer_json()
        campos = ("genero", "cancion", "autor", "compositores", "fecha_lanzamiento", "album", "reproducciones")
        if any(not str(datos.get(c, "")).strip() for c in campos):
            self.enviar_json({"error": "Todos los campos son obligatorios"}, 400)
            return

        conn = obtener_conexion()
        cursor = conn.cursor()
        cursor.execute("""
            INSERT INTO canciones (
                genero, cancion, autor, compositores,
                fecha_lanzamiento, album, reproducciones
            ) VALUES (?, ?, ?, ?, ?, ?, ?)
        """, tuple(str(datos[c]).strip() for c in campos))
        nuevo_id = cursor.lastrowid
        conn.commit()
        fila = conn.execute("SELECT * FROM canciones WHERE id = ?", (nuevo_id,)).fetchone()
        conn.close()
        self.enviar_json(dict(fila), 201)

    def do_PUT(self):
        ruta = urlparse(self.path).path
        cancion_id = self.obtener_id_ruta(ruta)
        if cancion_id is None:
            self.enviar_json({"error": "ID inválido"}, 400)
            return

        datos = self.leer_json()
        campos = ("genero", "cancion", "autor", "compositores", "fecha_lanzamiento", "album", "reproducciones")
        if any(not str(datos.get(c, "")).strip() for c in campos):
            self.enviar_json({"error": "Todos los campos son obligatorios"}, 400)
            return

        conn = obtener_conexion()
        cursor = conn.cursor()
        cursor.execute("""
            UPDATE canciones
            SET genero = ?, cancion = ?, autor = ?, compositores = ?,
                fecha_lanzamiento = ?, album = ?, reproducciones = ?
            WHERE id = ?
        """, tuple(str(datos[c]).strip() for c in campos) + (cancion_id,))
        conn.commit()

        if cursor.rowcount == 0:
            conn.close()
            self.enviar_json({"error": "Canción no encontrada"}, 404)
            return

        fila = conn.execute("SELECT * FROM canciones WHERE id = ?", (cancion_id,)).fetchone()
        conn.close()
        self.enviar_json(dict(fila))

    def do_DELETE(self):
        ruta = urlparse(self.path).path
        cancion_id = self.obtener_id_ruta(ruta)
        if cancion_id is None:
            self.enviar_json({"error": "ID inválido"}, 400)
            return

        conn = obtener_conexion()
        cursor = conn.cursor()
        cursor.execute("DELETE FROM canciones WHERE id = ?", (cancion_id,))
        conn.commit()
        eliminadas = cursor.rowcount
        conn.close()

        if eliminadas == 0:
            self.enviar_json({"error": "Canción no encontrada"}, 404)
            return

        self.enviar_json({"mensaje": "Registro eliminado correctamente"})


if __name__ == "__main__":
    os.chdir(BASE_DIR)
    inicializar_bd()
    puerto = 8000
    servidor = HTTPServer(("127.0.0.1", puerto), ManejadorCRUD)
    print(f"Base de datos SQLite lista en: {DB_PATH}")
    print(f"Abre tu proyecto en: http://localhost:{puerto}/frame.html")
    print("Presiona Ctrl + C para detener el servidor.")
    try:
        servidor.serve_forever()
    except KeyboardInterrupt:
        print("\nServidor detenido.")
        servidor.server_close()