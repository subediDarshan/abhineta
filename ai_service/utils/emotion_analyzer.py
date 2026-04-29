import cv2
from deepface import DeepFace
import numpy as np


EMOTION_KEYS = ['angry', 'happy', 'sad', 'fearful', 'disgusted', 'surprised', 'neutral']


def _neutral_result(match_score=50.0):
    return {
        'emotionBreakdown': {key: (100.0 if key == 'neutral' else 0.0) for key in EMOTION_KEYS},
        'dominantEmotion': 'neutral',
        'matchScore': round(match_score, 1),
        'verdict': 'partial_match' if match_score >= 40 else 'poor_match'
    }


def analyze_video_emotions(video_path, expected_weights=None):
    """
    Analyze sampled video frames and return averaged emotion percentages.
    """
    capture = cv2.VideoCapture(video_path)

    if not capture.isOpened():
        return _neutral_result()

    expected_weights = expected_weights or {}
    collected_emotions = []
    frame_index = 0

    try:
        while True:
            success, frame = capture.read()
            if not success:
                break

            if frame_index % 30 == 0:
                analysis = DeepFace.analyze(
                    frame,
                    actions=['emotion'],
                    enforce_detection=False
                )

                if isinstance(analysis, list):
                    analysis = analysis[0]

                emotions = analysis.get('emotion', {})
                collected_emotions.append({
                    key: float(emotions.get(key, 0.0)) for key in EMOTION_KEYS
                })

            frame_index += 1

        if not collected_emotions:
            return _neutral_result()

        averages = {
            key: round(float(np.mean([entry.get(key, 0.0) for entry in collected_emotions])), 1)
            for key in EMOTION_KEYS
        }

        dominant_emotion = max(averages, key=averages.get)

        if expected_weights:
            raw_score = sum(min(averages.get(key, 0.0), float(expected_weights.get(key, 0.0))) for key in EMOTION_KEYS)
            match_score = min(100.0, raw_score * 1.5)
        else:
            match_score = 50.0

        if match_score >= 70:
            verdict = 'strong_match'
        elif match_score >= 40:
            verdict = 'partial_match'
        else:
            verdict = 'poor_match'

        return {
            'emotionBreakdown': averages,
            'dominantEmotion': dominant_emotion,
            'matchScore': round(match_score, 1),
            'verdict': verdict
        }
    finally:
        capture.release()
