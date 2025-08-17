
import os, time
from typing import Optional
from jose import jwt, JWTError
from passlib.context import CryptContext

JWT_SECRET = os.getenv("JWT_SECRET", "devsecret_change_me")
JWT_ALG = "HS256"
ACCESS_TTL = 60 * 30
REFRESH_TTL = 60 * 60 * 24 * 14

pwd_ctx = CryptContext(schemes=["bcrypt"], deprecated="auto")

def hash_password(p: str) -> str:
    return pwd_ctx.hash(p)

def verify_password(p: str, hashed: str) -> bool:
    return pwd_ctx.verify(p, hashed)

def issue_tokens(sub: str, role: str):
    now = int(time.time())
    access = jwt.encode({"sub": sub, "role": role, "iat": now, "exp": now + ACCESS_TTL}, JWT_SECRET, algorithm=JWT_ALG)
    refresh = jwt.encode({"sub": sub, "typ": "refresh", "role": role, "iat": now, "exp": now + REFRESH_TTL}, JWT_SECRET, algorithm=JWT_ALG)
    return access, refresh

def verify_token(token: str) -> Optional[dict]:
    try:
        return jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALG])
    except JWTError:
        return None
