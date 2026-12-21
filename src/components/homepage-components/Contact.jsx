import emailjs from '@emailjs/browser'
import { useState } from 'react'

export default function Contact() {
    const [userEmail, setUserEmail] = useState("")
    const [message, setMessage] = useState("Hi, I am interested in getting a free homepage mockup designed for my business.")
    const [sending, setSending] = useState(false)

    // const [status, setStatus] = useState("")

    async function send() {
        if(sending) {
            return;
        }

        if(!userEmail.trim()) {
            alert("Please enter your email address.");
            return;
        }

        const emailInput = userEmail;
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/ ;
        if(!emailPattern.test(emailInput)) {
            alert("Please enter a valid email address.");
            return;
        }

        setSending(true)

        const templateParams = {
            user_email: userEmail,
            message: message,
        };
         
        try{
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                templateParams,
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            )
            alert("Message send successfully.")
        } catch (error) {
            console.error(error)
            alert("Message not send.")
        } finally {
            setSending(false)
        }
    }

    return(
        <div className="grid justify-items-center py-[25px] md:py-[50px] ">
            <h1 className="text-[12.5] md:text-[25px] ">Let's Design together </h1>

            <p className="text-[10.5px] md:text-[21px] mbs-[20px] md:mbs-[34px] text-gray-600">I'll design a free homepage mockup for your business within two weeks.</p>
            <p className="text-[10.5px] md:text-[21px] text-gray-600">Type your email and click send, and I'll get in touch within 24 hours.</p>

            <div className="flex justify-center items-center max-md:flex-col mbs-[25px] md:mbs-[34px] md:gap-[25px] ">
                <input 
                    className="rounded-[100vw] min-w-[205px] h-[36px] py-1 px-3 bg-indigo-700 focus:bg-indigo-900 text-white text-[13px] text-center" 
                    type="email" 
                    name="email" 
                    placeholder="email" 
                    onChange={ (e) => { setUserEmail(e.target.value) } }
                />
                <button 
                    onClick={send}
                    className="rounded-[100vw] w-[51px] md:w-[75px] h-[20px] md:h-[30px] max-md:mbs-[10px] bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-700 text-white active:text-gray-300"
                >
                    <p className="flex justify-center items-center px-[15px] md:px-[23px] py-[3.5px] md:py-[5.5px] fs-225 md:fs-350">Send</p>
                </button>
            </div>

            <p className="text-[10.5px] md:text-[21px] mbs-[20px] md:mbs-[34px] text-gray-600">
                Prefer WhatsApp?{" "}
                <a
                    target="_blank"
                    className="underline hover:text-gray-900 active:text-gray-900"
                    href="https://wa.me//971583070144?text=Hi, I'd like a free mockup"
                >
                    Message me for your free mockup.
                </a>
            </p>
        </div>
    )
}