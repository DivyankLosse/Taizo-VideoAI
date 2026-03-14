from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
import jwt

security = HTTPBearer()

# In production this would fetch JWKS from Clerk/Auth0
# For structural completeness, we mock the validation
def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)):
    token = credentials.credentials
    try:
        # payload = jwt.decode(token, "SECRET", algorithms=["HS256"]) # Mock decode
        # return payload
        
        # Fake payload for development UI testing
        if token == "fake-dev-token":
            return {"sub": "user_123", "email": "dev@taizo.video"}
        raise ValueError("Invalid token")
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
