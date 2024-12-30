import React, { useState } from 'react';
import OrgChartCSS from '../styles/OrgChart.module.css';

const OrgChartNode = ({ data }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggle = () => setIsExpanded(!isExpanded);

  return (
    <div className={OrgChartCSS["org-chart-node"]}>
      <div className={OrgChartCSS["org-chart-node-content"]} onClick={handleToggle}>
        <h3>{data.name}</h3>
        <p>{data.position}</p>
        <p>{data.mastery}</p>
        <span className={OrgChartCSS["expand-icon"]}>
          {isExpanded ? '▲' : '▼'}
        </span>
      </div>

      {isExpanded && data.children && (
        <div className={OrgChartCSS["org-chart-children"]}>
          {data.children.map((child, index) => (
            <OrgChartNode key={index} data={child} />
          ))}
        </div>
      )}
    </div>
  );
};

const OrgChart = ({ data }) => {
  return (
    <div className={OrgChartCSS["organization-chart"]}>
      <OrgChartNode data={data} />
    </div>
  );
};

export default OrgChart;
