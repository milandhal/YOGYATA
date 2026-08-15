const pdf = require("pdf-parse");
const ApiError = require("../utils/ApiError");

async function extractText(buffer) {
    try {
        const result = await pdf(buffer);
        console.log("Pages:", result.numpages);
        console.log("Text:", result.text);

        const text = (result.text || "").trim();

        console.log("Extracted text length:", text.length);
        console.log("Preview:", text.substring(0, 500));  
        if (!text || text.length < 50) {
            throw new ApiError(
                400,
                "Could not extract readable text - is this a scanned/image-only PDF?"
            );
        }

        return {
            text,
            meta: {
                numPages: result.numpages ?? null,
            },
        };
    } catch (err) {
        console.error("PDF Parse Error:", err);

        if (err.isOperational) throw err;

        throw new ApiError(
            400,
            "Failed to parse PDF: " + err.message
        );
    }
}

module.exports = { extractText };
