import os
import hashlib
import secrets
from datetime import datetime, timedelta, timezone
from typing import Dict, List, Optional, Any
import jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

JWT_SECRET_KEY = os.environ.get("THIRD_EYE_JWT_SECRET", "thirdeye_sih189_secure_dev_secret_key_2026")
JWT_ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 12  # 12 hours

security_bearer = HTTPBearer(auto_error=False)

def hash_password(password: str, salt: Optional[str] = None) -> str:
    """Hashes password using PBKDF2-HMAC-SHA256 with salt."""
    if not salt:
        salt = secrets.token_hex(16)
    key = hashlib.pbkdf2_hmac(
        "sha256",
        password.encode("utf-8"),
        salt.encode("utf-8"),
        iterations=100000
    )
    return f"{salt}${key.hex()}"

def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verifies a plain password against the stored PBKDF2 hash."""
    try:
        salt, stored_hash = hashed_password.split("$")
        computed = hashlib.pbkdf2_hmac(
            "sha256",
            plain_password.encode("utf-8"),
            salt.encode("utf-8"),
            iterations=100000
        ).hex()
        return secrets.compare_digest(stored_hash, computed)
    except Exception:
        return False

# In-Memory Police Personnel User Registry (Pre-seeded Demo Accounts)
DEMO_USERS: Dict[str, Dict[str, Any]] = {
    "admin_demo": {
        "user_id": "USR-001",
        "username": "admin_demo",
        "full_name": "SP R. K. Sharma, IPS",
        "email": "sp.admin@police.gov.in",
        "badge_number": "IPS-TEL-1092",
        "role": "admin",
        "department": "State Intelligence Headquarters",
        "hashed_password": hash_password("Admin@ThirdEye2026"),
        "is_active": True,
        "created_at": "2026-01-01T08:00:00Z",
        "last_login": None
    },
    "investigator_demo": {
        "user_id": "USR-002",
        "username": "investigator_demo",
        "full_name": "DSP Vikramaditya Deshmukh",
        "email": "dsp.vikram@police.gov.in",
        "badge_number": "DSP-CID-4491",
        "role": "investigator",
        "department": "Organized Crime & Hawala Cell",
        "hashed_password": hash_password("Investigate@ThirdEye2026"),
        "is_active": True,
        "created_at": "2026-01-05T09:30:00Z",
        "last_login": None
    },
    "constable_demo": {
        "user_id": "USR-003",
        "username": "constable_demo",
        "full_name": "Head Constable Ramesh Goud",
        "email": "hc.ramesh@police.gov.in",
        "badge_number": "HC-CYB-8832",
        "role": "constable",
        "department": "Cyberabad Station Intake Desk",
        "hashed_password": hash_password("Constable@ThirdEye2026"),
        "is_active": True,
        "created_at": "2026-01-10T11:00:00Z",
        "last_login": None
    }
}

def create_access_token(data: Dict[str, Any], expires_delta: Optional[timedelta] = None) -> str:
    """Generates signed JWT access token."""
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + (expires_delta or timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES))
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, JWT_SECRET_KEY, algorithm=JWT_ALGORITHM)

def decode_token(token: str) -> Dict[str, Any]:
    """Validates and decodes JWT token."""
    try:
        payload = jwt.decode(token, JWT_SECRET_KEY, algorithms=[JWT_ALGORITHM])
        return payload
    except jwt.ExpiredSignatureError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Session token has expired. Please login again."
        )
    except jwt.InvalidTokenError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication token."
        )

def get_current_user(credentials: Optional[HTTPAuthorizationCredentials] = Depends(security_bearer)) -> Dict[str, Any]:
    """FastAPI dependency to extract and authenticate current user from Bearer token."""
    if not credentials or not credentials.credentials:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication credentials required."
        )
    payload = decode_token(credentials.credentials)
    username = payload.get("sub")
    if not username or username not in DEMO_USERS:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User account not found or disabled."
        )
    user = DEMO_USERS[username]
    if not user.get("is_active", True):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="User account is deactivated. Contact Administrator."
        )
    return user

def require_roles(allowed_roles: List[str]):
    """Role-based authorization dependency factory."""
    def role_checker(current_user: Dict[str, Any] = Depends(get_current_user)) -> Dict[str, Any]:
        user_role = current_user.get("role", "").lower()
        if user_role not in [r.lower() for r in allowed_roles]:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"Access denied. Role '{user_role.upper()}' is not authorized for this resource."
            )
        return current_user
    return role_checker
