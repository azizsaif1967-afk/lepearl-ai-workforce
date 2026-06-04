"""Studio flat->model generation wrapper.

Reads JSON from stdin: {"image_b64": "...", "media_type": "image/jpeg", "prompt": "..."}
Writes JSON to stdout: {"image_b64": "..."} (PNG) on success, or {"error": "..."}.
"""
import asyncio
import base64
import json
import sys

from generate_image import generate_image

PROMPT = (
    "Use image 1 as the exact garment reference. Show this exact garment worn by a "
    "suitable fashion catalogue model, full body, standing naturally in a bright airy "
    "studio with a soft pearl-cream background, professional e-commerce model "
    "photography, soft daylight. The garment must match the reference perfectly in "
    "colour, pattern and style. "
)


async def main():
    try:
        payload = json.load(sys.stdin)
        image_bytes = base64.b64decode(payload["image_b64"])
        media_type = payload.get("media_type", "image/jpeg")
        extra = payload.get("prompt", "")
        out = await generate_image(
            PROMPT + extra,
            image_bytes=image_bytes,
            image_media_type=media_type,
            aspect_ratio="3:4",
            model="nano_banana_2",
        )
        print(json.dumps({"image_b64": base64.b64encode(out).decode()}))
    except Exception as e:  # noqa: BLE001
        print(json.dumps({"error": str(e)}))


if __name__ == "__main__":
    asyncio.run(main())
