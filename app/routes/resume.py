from datetime import datetime

from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from fastapi.responses import FileResponse
from app.services.parser import extract_text_from_pdf
from app.services.analyzer import analyze_resume
from app.services.report_generator import generate_pdf_report
from app.db import save_analysis_result, get_analysis_history, get_analysis_by_id

router = APIRouter()

@router.post("/upload")
async def upload_resume(file: UploadFile = File(...)):
    content = await file.read()

    with open(f"uploads/{file.filename}", "wb") as f:
        f.write(content)

    text = extract_text_from_pdf(f"uploads/{file.filename}")

    # Default job description for basic analysis
    job_desc = "python java sql machine learning react"
    result = analyze_resume(text, job_desc)

    analysis_id = save_analysis_result({
        "filename": file.filename,
        "job_description": job_desc,
        "analysis": result,
        "source": "upload",
        "created_at": datetime.utcnow(),
    })

    return {"id": analysis_id, **result}

@router.post("/analyze")
async def analyze(file: UploadFile = File(...), job_description: str = Form(...)):
    content = await file.read()

    with open(f"uploads/{file.filename}", "wb") as f:
        f.write(content)

    text = extract_text_from_pdf(f"uploads/{file.filename}")
    result = analyze_resume(text, job_description)

    analysis_id = save_analysis_result({
        "filename": file.filename,
        "job_description": job_description,
        "analysis": result,
        "source": "analyze",
        "created_at": datetime.utcnow(),
    })

    return {"id": analysis_id, **result}

@router.get("/history")
def history(limit: int = 20):
    records = get_analysis_history(limit)
    return {"count": len(records), "history": records}

@router.get("/history/{analysis_id}")
def get_history_item(analysis_id: str):
    item = get_analysis_by_id(analysis_id)
    if not item:
        raise HTTPException(status_code=404, detail="Analysis record not found")
    return item

@router.post("/download-report")
async def download_report(data: dict):
    """
    Generate and download a PDF report of the resume analysis
    """
    try:
        file_path = generate_pdf_report(data)
        return FileResponse(
            file_path,
            media_type="application/pdf",
            filename="resume-analysis.pdf"
        )
    except Exception as e:
        return {"error": str(e)}