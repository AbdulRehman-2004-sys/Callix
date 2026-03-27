import React from "react";
import { APP_CONFIG } from "../utils/constants";
import { FaComments, FaShieldAlt, FaUsers, FaVideo } from "react-icons/fa";

const iconMap = {
  FaVideo: FaVideo,
  FaComments: FaComments,
  FaShieldAlt: FaShieldAlt,
  FaUsers: FaUsers,
};

const colorMap = {
  blue: "bg-accent/20 text-accent",
  green: "bg-secondary/20 text-secondary",
  purple: "bg-primary/20 text-primary",
  indigo: "bg-[#818CF8]/20 text-[#818CF8]",
};

const FeaturesGrid = () => {
  const features = APP_CONFIG.FEATURES.slice(0, 4);
  return (
    <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
      {features.map((feature, index) => {
        const IconComponent = iconMap[feature.icon];
        return (
          <div
            key={index}
            className="bg-cardBg rounded-[1.5rem] p-6 shadow-lg border border-gray-800/50 hover:border-gray-700 transition-all backdrop-blur-md"
          >
            <div
              className={`w-12 h-12 ${colorMap[feature.color]} rounded-xl flex items-center justify-center mb-5`}
            >
              {IconComponent && <IconComponent className="w-6 h-6" />}
            </div>
            <h4 className="text-lg font-bold text-white mb-2 tracking-tight">
              {feature.title}
            </h4>
            <p className="text-sm text-slate-400 leading-relaxed">{feature.shortDescription}</p>
          </div>
        );
      })}
    </div>
  );
};

export default FeaturesGrid;
