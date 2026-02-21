from fastapi import FastAPI, File, UploadFile
import pdfplumber
import io

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Contract AI Backend Running Successfully"}

@app.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):
    
    if file.content_type != "application/pdf":
        return {"error": "Please upload a PDF file"}
    
    try:
        contents = await file.read()
        pdf_file = io.BytesIO(contents)
        
        extracted_text = ""
        
        with pdfplumber.open(pdf_file) as pdf:
            for page in pdf.pages:
                text = page.extract_text()
                if text:
                    extracted_text += text + "\n"
        
        return {
            "filename": file.filename,
            "extracted_text": extracted_text[:2000]  # limit preview
        }
    
    except Exception as e:
        return {"error": str(e)}