import React, { useState } from "react";
import Title from "../../components/Title";
import { assets, dashboardDummyData } from "../../assets/assets";

const Dashboard = () => {
  const [dashboard, setDashboard] = useState(dashboardDummyData);

  return (
    <div>
      <Title
        align={"left"}
        font="outfit"
        title={"Dashboard"}
        subTitle={
          "Monitor your room listings, track bookings and analyze revenue-all in one place. Stay updated with real-time insights to ensure smooth operations."
        }
      />
      {/*  */}
      <div className="flex gap-4 my-8">
        {/* ----- Total Bookings ----- */}
        <div className="bg-primary/3 border-primary/10 rounded flex p-4 pr-8">
          <img
            src={assets.totalBookingIcon}
            alt=""
            className="max-sm:hidden h-10"
          />
          <div className="flex flex-col sm:ml-4 font-medium">
            <p className="text-blue-500">Total Booking</p>
            <p className="text-neutral-400 text-base">
              {dashboard.totalBookings}
            </p>
          </div>
        </div>
        {/* ----- Total Revenue ----- */}
        <div className="bg-primary/3 border-primary/10 rounded flex p-4 pr-8">
          <img
            src={assets.totalRevenueIcon}
            alt=""
            className="max-sm:hidden h-10"
          />
          <div className="flex flex-col sm:ml-4 font-medium">
            <p className="text-blue-500">Total Revenue</p>
            <p className="text-neutral-400 text-base">
              $ {dashboard.totalRevenue}
            </p>
          </div>
        </div>
      </div>
      <h2 className="text-xl text-blue-950/70 font-medium mb-5">
        Recent Booking
      </h2>
      <div className="w-full max-w-3xl text-left border border-gray-300 rounded-lg max-h-80 overflow-y-scroll">
        <table className="w-full border-collapse">
          <thead className="bg-gray-50 sticky top-0">
            <tr>
              <th className="py-3 px-4 text-gray-800 font-medium text-left">
                User Name
              </th>
              <th className="py-3 px-4 text-gray-800 font-medium text-left max-sm:hidden">
                Room Name
              </th>
              <th className="py-3 px-4 text-gray-800 font-medium text-center">
                Total Amount
              </th>
              <th className="py-3 px-4 text-gray-800 font-medium text-center">
                Payment Status
              </th>
            </tr>
          </thead>

          <tbody className="text-sm">
            {dashboard.bookings.map((item, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="py-3 px-4 text-gray-700 border-t">
                  {item.user.username}
                </td>

                <td className="py-3 px-4 text-gray-700 border-t max-sm:hidden">
                  {item.room.roomType}
                </td>

                <td className="py-3 px-4 text-gray-700 border-t text-center">
                  $ {item.totalPrice}
                </td>

                <td className="py-3 px-4 border-t text-center">
                  <span
                    className={`inline-block py-1 px-3 text-xs rounded-full ${
                      item.isPaid
                        ? "bg-green-200 text-green-600"
                        : "bg-amber-200 text-yellow-600"
                    }`}
                  >
                    {item.isPaid ? "Completed" : "Pending"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
