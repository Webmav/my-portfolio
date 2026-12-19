import { FaExclamationTriangle } from "react-icons/fa"

export default function NotFoundPage() {
    return(
        <div className="grid justify-center mx-inline py-53.5 md:py-39.5 bg-white">
            <FaExclamationTriangle className="text-yellow-400 text-8xl mb-4"/>
            <h1 className="mx-inline justify-self-center">Not Found</h1>
        </div>
    )
}