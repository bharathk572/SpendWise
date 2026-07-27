import { LoaderCircle } from "lucide-react";

function LoadingSpinner() {

    return (

        <div className="flex justify-center items-center py-16">

            <LoaderCircle
                className="animate-spin text-blue-600"
                size={40}
            />

        </div>

    );

}

export default LoadingSpinner;