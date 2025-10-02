export type GeminiResponse = {
    candidates: { 
        content: {
            parts: { 
                text: string 
            }[];
        }
     }[];
};