from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from auth_utils import verify_token
from database import get_db
from models import User

router = APIRouter(prefix="/auth", tags=["Auth"])

class UserCreate(BaseModel):
    email: str
    full_name: str
    auth_provider_id: str

@router.post("/oauth/sync", summary="Sync IdP user to database")
async def sync_user(
    user_data: UserCreate, 
    token=Depends(verify_token),
    db: AsyncSession = Depends(get_db)
):
    """
    Called by front-end after successful Auth0/Clerk login to ensure 
    the user exists in the core Taizo database.
    """
    result = await db.execute(select(User).where(User.auth_provider_id == user_data.auth_provider_id))
    user = result.scalar_one_or_none()
    
    if not user:
        user = User(
            email=user_data.email,
            full_name=user_data.full_name,
            auth_provider_id=user_data.auth_provider_id
        )
        db.add(user)
        await db.commit()
        await db.refresh(user)
        return {"status": "created", "user_id": user.id}
    
    return {"status": "exists", "user_id": user.id}

@router.get("/me", summary="Get current user profile")
async def get_me(token=Depends(verify_token), db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(User).where(User.auth_provider_id == token["sub"]))
    user = result.scalar_one_or_none()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    return {
        "id": user.id,
        "email": user.email,
        "full_name": user.full_name,
        "avatar_url": user.avatar_url
    }
