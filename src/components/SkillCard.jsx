import React from "react";

const SkillCard = ({
    icon,
    title,
    items = [],
    tags = [],
    color = "cyan",
    numbered = false,
}) => {
    const colorStyles = {
        cyan: "border-cyan-500/30 hover:border-cyan-400",
        pink: "border-pink-500/30 hover:border-pink-400",
        green: "border-emerald-500/30 hover:border-emerald-400",
        orange: "border-orange-500/30 hover:border-orange-400",
    };

    const iconBg = {
        cyan: "bg-cyan-500/20 text-cyan-400",
        pink: "bg-pink-500/20 text-pink-400",
        green: "bg-emerald-500/20 text-emerald-400",
        orange: "bg-orange-500/20 text-orange-400",
    };

  
    const bgGlow = {
        cyan: "bg-[linear-gradient(135deg,#00B8DB_0%,#000000_100%)",
        pink: "bg-[linear-gradient(135deg,rgba(246,51,154,0.3)_0%,#000000_100%)]",
        green: "bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.18),transparent_60%)]",
        orange: "bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.18),transparent_60%)]",
    };

    return (
        <div
            className={`relative rounded-2xl p-6 border backdrop-blur-xl bg-[#0b1224]/80 transition duration-300 overflow-hidden ${colorStyles[color]}`}
        >
            {/* 🔥 Gradient Glow Layer */}
            <div className={`absolute inset-0 ${bgGlow[color]} opacity-100`}></div>

            {/* CONTENT */}
            <div className="relative z-10">
                {/* HEADER */}
                <div className="flex items-center gap-3 mb-6">
                    <div className={`p-3 rounded-xl ${iconBg[color]}`}>
                        {icon}
                    </div>
                    <h3 className="text-lg font-semibold text-white">{title}</h3>
                </div>

                {/* TAG STYLE */}
                {tags.length > 0 && (
                    <div className="flex flex-wrap gap-3">
                        {tags.map((tag, i) => (
                            <span
                                key={i}
                                className="px-4 py-1 rounded-full text-sm bg-pink-500/20 text-pink-300 border border-pink-500/30"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                )}

                {/* LIST STYLE */}
                {items.length > 0 && (
                    <div className="space-y-3">
                        {items.map((item, i) => (
                            <div
                                key={i}
                                className="flex items-center gap-3 bg-[#0b1224]/70 border border-white/10 rounded-lg px-4 py-2"
                            >
                                {numbered ? (
                                    <span className="text-xs bg-orange-500/20 text-orange-400 px-2 py-1 rounded">
                                        {i + 1}
                                    </span>
                                ) : (
                                    <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                                )}

                                <p className="text-sm text-gray-300">{item}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default SkillCard;