# my_space_brief
🚀 Core Concept
A voice-powered daily briefing that delivers space news, NASA updates, and astronomy insights tailored for busy college students passionate about space exploration.

✨ Key Features
Essential Features (Day 1 MVP):

Astronomy Picture of the Day: NASA’s daily photo with built-in description (AI-generated, student-friendly rephrasing as a future upgrade).

ISS Live Tracking: “Right now, astronauts are flying over [location].”

Today’s Space Headlines: 2–3 important space news stories, summarized.

One-Tap Playback: Big “Play My Space Brief 🚀” button for instant audio.

Student-Friendly Duration: 3–5 minute briefings perfect for walking to class.

Technical Pipeline:
NASA APIs → Summarization (later) → Text-to-Speech → Web Audio Player

🎯 Target User
College students interested in space who want to stay updated without spending time reading lengthy articles or watching long videos.

🛠️ Technical Scope
APIs Used:

NASA APOD (Astronomy Picture of the Day)

ISS Location API

NASA Mars Weather (optional, future add-on)

News API (space headlines)

OpenAI API (optional upgrade for friendlier summaries)

Text-to-Speech: Web Speech API (MVP) → Cloud TTS (future polish)

Tech Stack:

Frontend: Simple HTML/CSS/JavaScript or React with dark “space theme”

Backend: Node.js/Python for API orchestration

Audio: Web Speech API (no setup, works out of the box)

📱 User Experience

Open the app/website

See today’s Astronomy Picture of the Day (APOD as background)

Click “Play My Space Brief 🚀”

Listen while commuting/walking

Optional: Save interesting stories for later
