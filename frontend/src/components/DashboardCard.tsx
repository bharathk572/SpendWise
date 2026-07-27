import type { LucideIcon } from "lucide-react";

interface DashboardCardProps {

    title: string;

    value: string | number;

    icon: LucideIcon;

    color: string;

}

export default function DashboardCard({

    title,

    value,

    icon: Icon,

    color

}: DashboardCardProps) {

    return (

        <div
            className="
                bg-white
                rounded-xl
                shadow-md
                hover:shadow-xl
                transition-all
                duration-300
                p-6
                flex
                justify-between
                items-center
            "
        >

            <div>

                <p className="text-gray-500 text-sm">

                    {title}

                </p>

                <h2 className="text-3xl font-bold mt-2">

                    {value}

                </h2>

            </div>

            <div
                className={`p-4 rounded-full ${color}`}
            >

                <Icon
                    className="text-white"
                    size={28}
                />

            </div>

        </div>

    );

}