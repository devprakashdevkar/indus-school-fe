import React, { useEffect } from "react";
import { Chart } from "chart.js/auto";
import "./ProgressChart.scss";
import Button from "../Button/Button";

const ProgressChart = ({ currentScore, predictedScore, gradeThreshold = 80 }) => {
  useEffect(() => {
    const ctx = document.getElementById("progressChart");
    if (!ctx) return;

    const existingChart = Chart.getChart(ctx);
    if (existingChart) {
      existingChart.destroy();
    }

    const chartData = {
      labels: ["Current Score", "Predicted Score"],
      datasets: [
        {
          label: "Score",
          data: [
            currentScore !== null && currentScore !== undefined ? currentScore : 0,
            predictedScore !== null && predictedScore !== undefined ? predictedScore : 0,
          ],
          backgroundColor: ["#ef4444", "#3b82f6"],
          borderColor: ["#ef4444", "#3b82f6"],
          borderWidth: 0,
          borderRadius: 4,
          barThickness: 60,
        },
      ],
    };

    const thresholdPlugin = {
      id: "thresholdLine",
      afterDraw: (chart) => {
        const ctx = chart.ctx;
        const yScale = chart.scales.y;
        const thresholdY = yScale.getPixelForValue(gradeThreshold);

        ctx.save();
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.globalAlpha = 0.3;
        ctx.beginPath();
        ctx.moveTo(chart.chartArea.left, thresholdY);
        ctx.lineTo(chart.chartArea.right, thresholdY);
        ctx.stroke();
        ctx.restore();

        ctx.save();
        ctx.fillStyle = "#565656";
        ctx.font = "12px sans-serif";
        ctx.textAlign = "right";
        ctx.fillText(
          `Threshold: ${gradeThreshold}%`,
          chart.chartArea.right - 10,
          thresholdY - 5
        );
        ctx.restore();
      },
    };

    const newChart = new Chart(ctx, {
      type: "bar",
      data: chartData,
      plugins: [thresholdPlugin],
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
          title: {
            display: false,
          },
          tooltip: {
            callbacks: {
              label: function (context) {
                return `Score: ${context.parsed.y}%`;
              },
            },
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 100,
            ticks: {
              callback: function (value) {
                return value + "%";
              },
              stepSize: 20,
              font: {
                size: 12,
              },
              color: "#565656",
            },
            grid: {
              color: "#e9e9e9",
              drawBorder: false,
              lineWidth: 1,
            },
            border: {
              display: false,
            },
          },
          x: {
            ticks: {
              font: {
                size: 12,
              },
              color: "#565656",
            },
            grid: {
              display: false,
            },
            border: {
              display: false,
            },
          },
        },
        layout: {
          padding: {
            top: 20,
            right: 20,
            bottom: 20,
            left: 20,
          },
        },
      },
    });

    return () => {
      if (newChart) {
        newChart.destroy();
      }
    };
  }, [currentScore, predictedScore, gradeThreshold]);

  return (
    <div className="learning-pathway-progress-chart">
      <div className="learning-pathway-progress-chart__title">
        Progress Visualization
      </div>
      <div className="learning-pathway-progress-chart__container">
        <canvas id="progressChart"></canvas>
      </div>
      <div className="learning-pathway-progress-chart__footer">
        <Button variant="primary" className="learning-pathway-progress-chart__button">
          How to go from here ahead
        </Button>
        <div className="learning-pathway-progress-chart__threshold-note">
          Grade threshold: {gradeThreshold}%
        </div>
      </div>
    </div>
  );
};

export default ProgressChart;

