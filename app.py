import os
from flask import Flask, abort, jsonify, send_from_directory

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ALLOWED_EXTENSIONS = {".html", ".css", ".js", ".json", ".png", ".jpg", ".jpeg", ".svg", ".ico"}

app = Flask(__name__)


@app.route("/")
def index():
    """Serve the AgriSmart login entry page."""
    return send_from_directory(BASE_DIR, "index.html")


@app.route("/health")
def health():
    """Health check endpoint for Google Cloud Run."""
    return jsonify({"status": "ok"}), 200


@app.route("/<path:filename>")
def serve_page(filename: str):
    """Serve allowed frontend assets while blocking server/config files."""
    _, ext = os.path.splitext(filename.lower())
    if ext not in ALLOWED_EXTENSIONS:
        abort(404)

    file_path = os.path.abspath(os.path.join(BASE_DIR, filename))
    if not file_path.startswith(BASE_DIR + os.sep) or not os.path.isfile(file_path):
        abort(404)

    return send_from_directory(BASE_DIR, filename)


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8080))
    app.run(host="0.0.0.0", port=port)
