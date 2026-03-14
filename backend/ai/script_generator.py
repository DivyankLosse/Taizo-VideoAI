import os
import json
from openai import AsyncOpenAI
from pydantic import BaseModel, Field
from typing import List, Optional

# Expected response format from the LLM
class Scene(BaseModel):
    narration: str = Field(description="The spoken text for this scene.")
    broll_keyword: str = Field(description="1-2 highly descriptive keywords to search for stock video for this scene (e.g., 'coding laptop', 'forest sunset').")

class VideoScript(BaseModel):
    title: str = Field(description="A catchy title for the video.")
    scenes: List[Scene] = Field(description="List of scenes making up the short video.")
    hook: str = Field(description="A scroll-stopping hook to be overlaid on the first frame.")
    hashtags: str = Field(description="A space-separated string of 3-5 relevant hashtags.")

class ScriptGenerator:
    def __init__(self):
        # We will use the system's OPENAI_API_KEY environment variable.
        self.client = AsyncOpenAI(api_key=os.getenv("OPENAI_API_KEY"))

    async def generate_script(self, prompt: str, style: str = "tiktok_trending", duration_seconds: int = 30) -> VideoScript:
        """
        Generates a script tailored for short-form video (TikTok, Shorts, Reels).
        """
        word_count_target = int(duration_seconds * 2.5) # approx 150 words per minute

        system_prompt = f"""
        You are an expert short-form video scriptwriter (TikTok, Reels, Shorts).
        Your job is to write a highly engaging script based on the user's prompt. 
        Style: {style}
        Target Duration: ~{duration_seconds} seconds (roughly {word_count_target} words).
        Return the result strictly adhering to the JSON schema.
        Break the script down into 3-5 logical scenes. Each scene needs a broll_keyword for stock footage lookup.
        """

        response = await self.client.beta.chat.completions.parse(
            model="gpt-4o-mini", # Cost-effective model for this task
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": f"Topic/Prompt: {prompt}"}
            ],
            response_format=VideoScript,
            temperature=0.7
        )

        return response.choices[0].message.parsed

# Example usage (for testing module standalone)
if __name__ == "__main__":
    import asyncio
    from dotenv import load_dotenv
    load_dotenv()
    
    async def test():
        gen = ScriptGenerator()
        script = await gen.generate_script("3 reasons why Python is the best language for AI startups")
        print(script.model_dump_json(indent=2))
        
    # asyncio.run(test())
