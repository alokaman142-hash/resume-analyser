def analyze_resume(resume_text, job_desc):
    skills = ["python", "java", "sql", "machine learning", "react"]

    found = [s for s in skills if s in resume_text.lower()]
    required = [s for s in skills if s in job_desc.lower()]

    missing = list(set(required) - set(found))

    ats_score = int((len(found) / len(skills)) * 100) if found else 0
    match_score = int((len(found) / len(required)) * 100) if required else 0

    suggestions = []
    if missing:
        suggestions.append(f"Add missing skills: {', '.join(missing)}")
    if ats_score < 50:
        suggestions.append("Improve resume quality and add more relevant keywords")

    return {
        "ats_score": ats_score,
        "match_score": match_score,
        "skills_found": found,
        "missing_skills": missing,
        "suggestions": suggestions,
    }