import React from 'react';
import { TrendingUp, DollarSign, ShoppingBag, Users } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-6">
        <StatCard icon={DollarSign} label="Total Revenue" value="Rs. 1,240,500" change="+12.5%" />
        <StatCard icon={ShoppingBag} label="Total Orders" value="1,450" change="+8.2%" />
        <StatCard icon={Users} label="Active Users" value="840" change="+5.1%" />
        <StatCard icon={TrendingUp} label="Avg. Order" value="Rs. 850" change="-2.4%" />
      </div>

      {/* Recent Orders Table */}
      <div className="bg-white rounded-[40px] p-8 shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold mb-6">Recent Orders</h3>
        <table className="w-full">
          <thead>
            <tr className="text-left text-xs text-gray-400 uppercase tracking-widest border-b">
              <th className="pb-4 font-bold">Order ID</th>
              <th className="pb-4 font-bold">Customer</th>
              <th className="pb-4 font-bold">Branch</th>
              <th className="pb-4 font-bold">Status</th>
              <th className="pb-4 font-bold">Amount</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            <OrderRow id="#Y4JWTX" customer="Hurraira" branch="DHA Phase 6" status="ACCEPTED" amount="1,261" />
            <OrderRow id="#A9KLP2" customer="John Doe" branch="Bahadurabad" status="DELIVERED" amount="850" />
            <OrderRow id="#B3XCV1" customer="Jane Smith" branch="Clifton" status="PREPARING" amount="2,100" />
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, change }: { icon: any, label: string, value: string, change: string }) {
  const isPositive = change.startsWith('+');
  return (
    <div className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-50">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-gray-50 rounded-2xl text-gray-400">
          <Icon size={24} />
        </div>
        <span className={`text-xs font-bold ${isPositive ? 'text-green-500' : 'text-red-500'}`}>{change}</span>
      </div>
      <div className="text-xs text-gray-400 font-bold uppercase tracking-wider">{label}</div>
      <div className="text-2xl font-black mt-1">{value}</div>
    </div>
  );
}

function OrderRow({ id, customer, branch, status, amount }: any) {
  return (
    <tr className="border-b last:border-0">
      <td className="py-4 font-bold">{id}</td>
      <td className="py-4 text-gray-600">{customer}</td>
      <td className="py-4 text-gray-600">{branch}</td>
      <td className="py-4">
        <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded-full">{status}</span>
      </td>
      <td className="py-4 font-bold">Rs. {amount}</td>
    </tr>
  );
}
