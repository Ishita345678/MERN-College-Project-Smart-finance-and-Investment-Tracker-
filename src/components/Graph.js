import React from 'react'
import { Doughnut } from 'react-chartjs-2';
import { Chart, ArcElement } from 'chart.js'
import Labels from './Labels';
import { chart_Data, getTotal } from '../helper/helper'
import { default as api } from '../store/apiSlice';

Chart.register(ArcElement);

export default function Graph() {

  // ================= MAIN GRAPH =================
  const { data, isFetching, isSuccess, isError } = api.useGetLabelsQuery();

  // ================= INSIGHTS =================
  const { data: insights } = api.useGetInsightsQuery();

  let graphData;

  console.log("LABEL DATA:", data);
  console.log("INSIGHTS:", insights);

  if (isFetching) {
    graphData = <div>Fetching</div>;
  } else if (isSuccess) {
    graphData = <Doughnut {...chart_Data(data)} />;
  } else if (isError) {
    graphData = <div>Error</div>;
  }

  return (
    <div className="flex justify-content max-w-xs mx-auto">
      <div className="item">

        {/* ================= DOUGHNUT ================= */}
        <div className="chart relative">
          {graphData}

          <h3 className='mb-4 font-bold title text-center'>
            Total
            <span className='block text-3xl text-emerald-400'>
              ₹{getTotal(data) ?? 0}
            </span>
          </h3>
        </div>

        {/* ================= LABELS ================= */}
        <div className="flex flex-col py-6 gap-4">
          <Labels />
        </div>

        {/* ================= INSIGHTS BAR ================= */}
        {insights && (
          <div className="mt-6 w-full">

            <h2 className="font-bold mb-4 text-center text-lg">
              Spending Insights
            </h2>

            {/* sort highest first */}
            {[...insights]
              .sort((a, b) => b.percent - a.percent)
              .map(item => (
                <div key={item.category} className="mb-4">

                  {/* label + percent */}
                  <div className="flex justify-between text-sm mb-1 capitalize">
                    <span>{item.category}</span>
                    <span>{item.percent}%</span>
                  </div>

                  {/* bar */}
                  <div className="w-full bg-gray-200 h-3 rounded">
                    <div
                      className="bg-indigo-500 h-3 rounded transition-all duration-500"
                      style={{ width: `${item.percent}%` }}
                    ></div>
                  </div>

                </div>
              ))
            }

          </div>
        )}

      </div>
    </div>
  )
}