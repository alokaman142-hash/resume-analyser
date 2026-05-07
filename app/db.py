import os
from datetime import datetime

from pymongo import MongoClient
from bson import ObjectId

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
MONGO_DB = os.getenv("MONGO_DB", "resume_analyzer")

client = MongoClient(MONGO_URI)
db = client[MONGO_DB]
resume_collection = db["resume_analysis"]


def serialize_document(document):
    document["id"] = str(document.pop("_id"))
    if "created_at" in document and isinstance(document["created_at"], datetime):
        document["created_at"] = document["created_at"].isoformat()
    return document


def save_analysis_result(payload):
    payload = payload.copy()
    payload["created_at"] = datetime.utcnow()
    result = resume_collection.insert_one(payload)
    return str(result.inserted_id)


def get_analysis_history(limit=20):
    cursor = resume_collection.find().sort("created_at", -1).limit(limit)
    return [serialize_document(doc) for doc in cursor]


def get_analysis_by_id(analysis_id):
    try:
        document = resume_collection.find_one({"_id": ObjectId(analysis_id)})
    except Exception:
        return None
    return serialize_document(document) if document else None
