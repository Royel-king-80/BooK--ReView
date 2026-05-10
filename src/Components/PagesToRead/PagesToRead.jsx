import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

// 🎯 Custom Shape Bar (REQUIRED)
const CustomBar = (props) => {
  const { x, y, width, height, fill } = props;

  return (
    <path
      d={`
        M${x},${y + height}
        C${x + width / 3},${y + height}
         ${x + width / 2},${y}
         ${x + width},${y}
        L${x + width},${y + height}
        Z
      `}
      fill={fill}
    />
  );
};

const PagesToRead = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const readBooks =
      JSON.parse(localStorage.getItem("read")) || [];

    const chartData = readBooks.map((book) => ({
      name: book.bookName,
      pages: book.totalPages,
    }));

    setData(chartData);
  }, []);

  return (
    <div className="w-11/12 max-w-[1171px] mx-auto py-10">

      {/* HEADER */}
      <h1 className="text-4xl font-bold text-center mb-10 text-[#131313]">
        Pages to Read
      </h1>

      {/* EMPTY STATE */}
      {data.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          No books found in Read list
        </p>
      ) : (
        <div className="w-full h-[500px] bg-white p-6 rounded-xl shadow">

          <ResponsiveContainer width="100%" height="100%">

            <BarChart data={data}>

              {/* AXIS */}
              <XAxis dataKey="name" />
              <YAxis />

              {/* TOOLTIP */}
              <Tooltip />

              {/* CUSTOM BAR (IMPORTANT) */}
              <Bar
                dataKey="pages"
                fill="#22C55E"
                shape={<CustomBar />}
              >
                {data.map((_, index) => (
                  <Cell key={index} />
                ))}
              </Bar>

            </BarChart>

          </ResponsiveContainer>

        </div>
      )}

    </div>
  );
};

export default PagesToRead;
