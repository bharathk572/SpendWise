import type { LucideIcon } from "lucide-react";

interface DashboardCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    color: string;
}

function DashboardCard({
    title,
    value,
    icon: Icon,
    color,
}: DashboardCardProps) {
    return (
        <div
            className="
                group
                relative
                overflow-hidden
                rounded-3xl
                border
                border-slate-800
                bg-slate-900/80
                backdrop-blur-xl
                p-6
                shadow-xl
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-blue-500/30
                hover:shadow-2xl
            "
        >
            <div className="flex items-start justify-between">

                <div>

                    <p className="text-sm font-medium text-slate-400 uppercase tracking-wide">
                        {title}
                    </p>

                    <h2 className="mt-4 text-3xl font-bold text-white break-words">
                        {value}
                    </h2>

                </div>

                <div
                    className={`
                        flex
                        h-14
                        w-14
                        items-center
                        justify-center
                        rounded-2xl
                        bg-gradient-to-r
                        ${color}
                        shadow-lg
                    `}
                >
                    <Icon
                        size={28}
                        className="text-white"
                    />
                </div>

            </div>

            <div
                className="
                    absolute
                    inset-x-0
                    bottom-0
                    h-1
                    bg-gradient-to-r
                    opacity-0
                    transition-opacity
                    duration-300
                    group-hover:opacity-100
                    from-blue-500
                    via-indigo-500
                    to-purple-500
                "
            />
        </div>
    );
}

export default DashboardCard;