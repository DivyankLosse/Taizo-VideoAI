import os
from openai import AsyncOpenAI
from typing import List, Dict

class CaptionEngine:
    def __init__(self):
        self.client = AsyncOpenAI(api_key=os.getenv("OPENAI_API_KEY"))

    async def generate_captions(self, audio_filepath: str) -> List[Dict]:
        """
        Takes an audio path, sends to Whisper.
        Returns a list of dicts: {"word": "hello", "start": 0.0, "end": 0.5}
        """
        try:
            with open(audio_filepath, "rb") as audio_file:
                # We request "verbose_json" and timestamp_granularities="word"
                # to get word-by-word timestamps for TikTok style captions
                response = await self.client.audio.transcriptions.create(
                    model="whisper-1",
                    file=audio_file,
                    response_format="verbose_json",
                    timestamp_granularities=["word"]
                )
            
            # OpenAI Python SDK automatically maps verbose_json nested structures
            # into accessible objects
            words = []
            if hasattr(response, 'words') and response.words:
                for w in response.words:
                    words.append({
                        "word": w.word,
                        "start": w.start,
                        "end": w.end
                    })
            return words
            
        except Exception as e:
            print(f"Error generating captions: {str(e)}")
            raise e
