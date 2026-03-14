from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from auth_utils import verify_token
from database import get_db
from models import User, Workspace, WorkspaceMember

router = APIRouter(prefix="/workspaces", tags=["Workspaces"])

class WorkspaceCreate(BaseModel):
    name: str

@router.post("/", summary="Create a new workspace")
async def create_workspace(
    data: WorkspaceCreate,
    token = Depends(verify_token),
    db: AsyncSession = Depends(get_db)
):
    # Find user from token sub
    user_res = await db.execute(select(User).where(User.auth_provider_id == token["sub"]))
    user = user_res.scalar_one_or_none()
    
    if not user:
        raise HTTPException(status_code=404, detail="User not verified in DB")

    new_workspace = Workspace(name=data.name, owner_id=user.id)
    db.add(new_workspace)
    await db.flush() # flush to get workspace id

    # Owner is automatically an admin member
    member = WorkspaceMember(workspace_id=new_workspace.id, user_id=user.id, role="admin")
    db.add(member)
    
    await db.commit()
    await db.refresh(new_workspace)
    
    return {"id": new_workspace.id, "name": new_workspace.name}

@router.get("/", summary="List user workspaces")
async def list_workspaces(
    token = Depends(verify_token),
    db: AsyncSession = Depends(get_db)
):
    user_res = await db.execute(select(User).where(User.auth_provider_id == token["sub"]))
    user = user_res.scalar_one_or_none()
    
    if not user:
        raise HTTPException(status_code=404, detail="User not verified in DB")

    # Fetch workspaces where user is a member
    query = select(Workspace).join(WorkspaceMember).where(WorkspaceMember.user_id == user.id)
    results = await db.execute(query)
    workspaces = results.scalars().all()

    return [{"id": w.id, "name": w.name, "role": next((m.role for m in w.members if m.user_id == user.id), None)} for w in workspaces]
