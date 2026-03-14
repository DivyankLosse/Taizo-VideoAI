import os
import aiofiles
from openai import AsyncOpenAI
import uuid

class TTSEngine:
    def __init__(self):
        self.client = AsyncOpenAI(api_key=os.getenv("OPENAI_API_KEY"))

    async def generate_voiceover(self, text: str, voice: str = "alloy", output_dir: str = "/tmp") -> str:
        """
        Generates TTS using OpenAI's tts-1 model.
        Returns the file path to the generated MP3.
        """
        # Ensure output dict exists
        os.makedirs(output_dir, exist_ok=True)
        filename = f"voiceover_{uuid.uuid4().hex[:8]}.mp3"
        filepath = os.path.join(output_dir, filename)

        try:
            response = await self.client.audio.speech.create(
                model="tts-1",
                voice=voice,
                input=text
            )
            
            # Using synchronous write for simplicity in aiofiles might be tricky with binary iterators
            # Better to use the direct dump
            response.stream_to_file(filepath)
            
            return filepath
        except Exception as e:
            print(f"Error generating TTS: {str(e)}")
            raise e
