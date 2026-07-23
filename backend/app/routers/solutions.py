from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import Optional

from ..database import get_db
from ..models.models import Solution
from ..schemas.schemas import SolutionCreate, SolutionOut
from ..services.auth import get_current_admin

router = APIRouter(prefix="/api/solutions", tags=["solutions"])


@router.get("/", response_model=list[SolutionOut])
def list_solutions(active_only: bool = True, db: Session = Depends(get_db)):
    query = db.query(Solution)
    if active_only:
        query = query.filter(Solution.is_active == True)
    return query.order_by(Solution.order).all()


@router.get("/{solution_id}", response_model=SolutionOut)
def get_solution(solution_id: int, db: Session = Depends(get_db)):
    solution = db.query(Solution).filter(Solution.id == solution_id).first()
    if not solution:
        raise HTTPException(status_code=404, detail="Solución no encontrada")
    return solution


@router.post("/", response_model=SolutionOut, dependencies=[Depends(get_current_admin)])
def create_solution(data: SolutionCreate, db: Session = Depends(get_db)):
    slug = data.slug or data.title.lower().replace(" ", "-")
    solution = Solution(**data.model_dump(exclude={"slug"}), slug=slug)
    db.add(solution)
    db.commit()
    db.refresh(solution)
    return solution


@router.put("/{solution_id}", response_model=SolutionOut, dependencies=[Depends(get_current_admin)])
def update_solution(solution_id: int, data: SolutionCreate, db: Session = Depends(get_db)):
    solution = db.query(Solution).filter(Solution.id == solution_id).first()
    if not solution:
        raise HTTPException(status_code=404, detail="Solución no encontrada")
    for key, value in data.model_dump(exclude_unset=True).items():
        if key != "slug":
            setattr(solution, key, value)
    db.commit()
    db.refresh(solution)
    return solution


@router.delete("/{solution_id}", dependencies=[Depends(get_current_admin)])
def delete_solution(solution_id: int, db: Session = Depends(get_db)):
    solution = db.query(Solution).filter(Solution.id == solution_id).first()
    if not solution:
        raise HTTPException(status_code=404, detail="Solución no encontrada")
    db.delete(solution)
    db.commit()
    return {"message": "Solución eliminada"}
