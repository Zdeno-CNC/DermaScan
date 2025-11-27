export const ANALYSIS_PROMPT = `
  Analyze the face in this image acting as a professional dermatologist and aesthetician. 
  Perform a technical assessment of 5 aging factors.
  
  Return ONLY a raw JSON object (no markdown, no backticks) with the following structure:
  {
    "fineLines": number (0-100, where higher means more wrinkles),
    "textureElasticity": number (0-100, where higher is better quality),
    "volumeSagging": number (0-100, where higher is more sagging),
    "eyeArea": number (0-100, where higher is more aging signs),
    "pigmentation": number (0-100, where higher is more uneven tone),
    "estimatedAge": number (integer estimate based on visual analysis),
    "summary": "A 1-sentence professional clinical summary of the skin condition in Slovak language."
  }
`;