import { useState } from 'react'
import { GoogleGenAI } from "@google/genai";


export default function AiPage() {
    const ai = new GoogleGenAI({
        apiKey: import.meta.env.VITE_GEMINI_API_KEY
    });
    
    const [message, setMessage] = useState("Hi!");
    const [response, setResponse] = useState("");
    
    async function run() {
        try {
            const response = await ai.models.generateContent({
                model: "gemini-3.5-flash-lite",
                contents: message,
            })
            setResponse(response.text)
        } catch(error) {
            console.log(error)
            setResponse("Server is overloaded. Please try again after some time")
        }
        
        return;
    }

    return(
        <div className="min-h-[515px] flex flex-col items-center justify-center gap-[14px]">
            <input
                className='border border-black px-3 py-1 min-w-[250px] text-center' 
                value={message}
                onChange={(e) => {setMessage(e.target.value)}}
                onKeyDown={(e) => {
                    if(e.key == "Enter") {
                        run()
                        return;
                    }
                }}
            />

            <button 
                onClick={run} 
                className='border border-black px-3 py-1 ' 
            >
                Ask
            </button>

            <h1 className="max-w-[700px] text-center"> { response } </h1>
        </div>
    )
}