import React from 'react';

interface ChartData {
  [key: string]: string | number;
}

interface ChartCardProps {
  title: string;
  data: ChartData[];
  dataKey: string;
  color: string;
}

const ChartCard: React.FC<ChartCardProps> = ({ title, data, dataKey, color }) => {
  const maxValue = Math.max(...data.map(item => Number(item[dataKey])));

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">{title}</h3>
      <div className="space-y-4">
        {data.map((item, index) => {
          const value = Number(item[dataKey]);
          const percentage = (value / maxValue) * 100;
          
          return (
            <div key={index} className="flex items-center gap-4">
              <div className="w-12 text-sm text-gray-600 font-medium">
                {item.day || item.name}
              </div>
              <div className="flex-1">
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="h-3 rounded-full transition-all duration-500"
                    style={{ 
                      width: `${percentage}%`,
                      backgroundColor: color 
                    }}
                  />
                </div>
              </div>
              <div className="w-12 text-sm text-gray-900 font-semibold text-right">
                {value}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ChartCard;