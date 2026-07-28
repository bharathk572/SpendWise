import { LoaderCircle } from "lucide-react";

function LoadingSpinner() {

    return (

        <div className="flex items-center justify-center py-20">

            <div
                className="
                    flex
                    flex-col
                    items-center
                    gap-5
                    rounded-3xl
                    border
                    border-slate-800
                    bg-slate-900/80
                    backdrop-blur-xl
                    px-10
                    py-8
                    shadow-2xl
                "
            >

                <div
                    className="
                        flex
                        h-20
                        w-20
                        items-center
                        justify-center
                        rounded-full
                        bg-gradient-to-r
                        from-blue-600
                        via-indigo-600
                        to-purple-600
                        shadow-xl
                    "
                >

                    <LoaderCircle
                        size={42}
                        className="animate-spin text-white"
                    />

                </div>

                <div className="text-center">

                    <h2 className="text-lg font-semibold text-white">
                        Loading...
                    </h2>

                    <p className="mt-1 text-sm text-slate-400">
                        Please wait while we fetch your data.
                    </p>

                </div>

            </div>

        </div>

    );

}

export default LoadingSpinner;