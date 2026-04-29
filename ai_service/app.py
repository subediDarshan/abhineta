import os
import sys

LOCAL_PACKAGES = os.path.join(os.path.dirname(__file__), '.python_packages')
if os.path.isdir(LOCAL_PACKAGES) and LOCAL_PACKAGES not in sys.path:
    sys.path.insert(0, LOCAL_PACKAGES)

from flask import Flask, request, jsonify
from flask_cors import CORS
from utils.emotion_analyzer import analyze_video_emotions

app = Flask(__name__)
CORS(app)


@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'ok'})


@app.route('/analyze', methods=['POST'])
def analyze():
    data = request.get_json() or {}
    video_path = data.get('video_path')
    emotion_weights = data.get('emotion_weights', {})

    if not video_path:
        return jsonify({'error': 'video_path is required'}), 400

    if not os.path.exists(video_path):
        return jsonify({'error': f'File not found: {video_path}'}), 404

    try:
        result = analyze_video_emotions(video_path, emotion_weights)
        return jsonify(result)
    except Exception as exc:
        return jsonify({'error': str(exc)}), 500


if __name__ == '__main__':
    app.run(port=5001, debug=True)
