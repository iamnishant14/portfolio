"use client"
// app/components/SkillChart.tsx
import React from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import { Skill } from "@/types";

const COLORS = ["#0d9488", "#22d3ee", "#f59e0b", "#f43f5e", "#6366f1"];

interface SkillChartProps {
  skill: Skill;
}

const SkillChart: React.FC<SkillChartProps> = ({ skill }) => {
  const data = [
    { name: skill.name, value: skill.proficiency },
    { name: "", value: 100 - skill.proficiency },
  ];
  return (
    <div className="w-32 h-32 mx-auto">
      <PieChart width={150} height={150}>
        <Pie
          data={data}
          dataKey="value"
          outerRadius={60}
          fill="#8884d8"
          isAnimationActive={false}
          startAngle={90}
          endAngle={-270}
        >
          {data.map((entry, index) => (
            <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip formatter={(value: number) => `${value}%`} />
      </PieChart>
      <div className="text-center mt-2 text-sm font-medium text-gray-700 dark:text-gray-300">
        {skill.name}
      </div>
    </div>
  );
};

export default SkillChart;
