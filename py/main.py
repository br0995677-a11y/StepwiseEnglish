"""Speaking AI backend. Ishga tushirish:
    pip install fastapi uvicorn anthropic
    export ANTHROPIC_API_KEY=...
    uvicorn main:app --reload
"""
import json, os, sqlite3, datetime
from fastapi import FastAPI, Header, HTTPException
from pydantic import BaseModel, Field
from anthropic import Anthropic

DAILY_LIMIT = int(os.getenv("DAILY_LIMIT", "20"))
MODEL = os.getenv("SPEAKING_MODEL", "claude-sonnet-4-6")
client = Anthropic()
app = FastAPI()

db = sqlite3.connect("speaking.db", check_same_thread=False)
db.executescript("""
CREATE TABLE IF NOT EXISTS turns(id INTEGER PRIMARY KEY, user TEXT, day TEXT, session TEXT,
  level TEXT, topic TEXT, text TEXT, scores TEXT);
CREATE TABLE IF NOT EXISTS errors(user TEXT, original TEXT, correction TEXT, rule TEXT,
  count INTEGER DEFAULT 1, last_seen TEXT, PRIMARY KEY(user, original, correction));
""")

CRITERIA = {
    "IELTS": "IELTS Speaking band descriptors (Fluency & Coherence, Lexical Resource, Grammatical Range & Accuracy). Scores are bands 0-9 in 0.5 steps.",
    "default": "CEFR level {level}. Scores are 1-10 relative to what is expected at {level}.",
}

SYSTEM = """You are a friendly English speaking partner and examiner.
Level/criteria: {criteria}
Topic: {topic}
Rules:
- Continue the conversation naturally in 1-3 short sentences, then ask ONE follow-up question. Keep vocabulary suited to the level.
- Input is a speech transcript: ignore punctuation/capitalisation and likely recognition glitches.
- Report at most 2 errors, the most important ones only. "rule" is a one-sentence explanation in simple English.
- Reply with ONLY valid JSON, no markdown:
{{"reply": str, "feedback": {{"grammar": num, "vocabulary": num, "fluency": num, "relevance": num, "summary": str}},
 "errors": [{{"original": str, "correction": str, "rule": str}}]}}"""

class Msg(BaseModel):
    role: str
    content: str

class Turn(BaseModel):
    session_id: str
    level: str = "B1"
    topic: str = "Daily life"
    text: str = Field(min_length=1, max_length=1500)
    history: list[Msg] = []

def used_today(user: str) -> int:
    day = datetime.date.today().isoformat()
    return db.execute("SELECT COUNT(*) FROM turns WHERE user=? AND day=?", (user, day)).fetchone()[0]

@app.post("/api/speaking/turn")
def turn(t: Turn, x_user_id: str = Header(...)):
    if used_today(x_user_id) >= DAILY_LIMIT:
        raise HTTPException(429, "Daily limit reached")
    crit = CRITERIA["IELTS"] if t.level == "IELTS" else CRITERIA["default"].format(level=t.level)
    msgs = [m.model_dump() for m in t.history if m.role in ("user", "assistant")]
    msgs.append({"role": "user", "content": t.text})
    if msgs[0]["role"] != "user":          # API birinchi xabar user bo'lishini talab qiladi
        msgs.insert(0, {"role": "user", "content": "Let's start."})
    resp = client.messages.create(model=MODEL, max_tokens=700,
                                  system=SYSTEM.format(criteria=crit, topic=t.topic), messages=msgs)
    raw = resp.content[0].text.strip().removeprefix("```json").removesuffix("```").strip()
    try:
        data = json.loads(raw)
    except json.JSONDecodeError:
        raise HTTPException(502, "Model javobi noto'g'ri formatda")
    errors = (data.get("errors") or [])[:2]
    now = datetime.datetime.utcnow().isoformat()
    db.execute("INSERT INTO turns(user,day,session,level,topic,text,scores) VALUES(?,?,?,?,?,?,?)",
               (x_user_id, datetime.date.today().isoformat(), t.session_id, t.level, t.topic, t.text,
                json.dumps(data.get("feedback", {}))))
    for e in errors:
        db.execute("""INSERT INTO errors(user,original,correction,rule,last_seen) VALUES(?,?,?,?,?)
                      ON CONFLICT(user,original,correction) DO UPDATE SET count=count+1,last_seen=excluded.last_seen""",
                   (x_user_id, e["original"].lower(), e["correction"], e.get("rule", ""), now))
    db.commit()
    data["errors"] = errors
    data["remaining"] = max(DAILY_LIMIT - used_today(x_user_id), 0)
    return data

@app.get("/api/speaking/errors")
def errors(x_user_id: str = Header(...)):
    rows = db.execute("SELECT original,correction,rule,count FROM errors WHERE user=? ORDER BY count DESC, last_seen DESC LIMIT 50",
                      (x_user_id,)).fetchall()
    return [dict(zip(("original", "correction", "rule", "count"), r)) for r in rows]
