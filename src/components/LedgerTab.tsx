import { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Plus, Coffee, ShoppingBag, Home, Car, Heart } from 'lucide-react';

const MOCK_EXPENSES = [
  { id: 1, title: '周末晚餐', amount: 280, payer: 'boy', category: 'food', date: '今天 19:30' },
  { id: 2, title: '超市采购', amount: 156.5, payer: 'girl', category: 'shopping', date: '昨天 15:20' },
  { id: 3, title: '电费', amount: 89, payer: 'boy', category: 'home', date: '3月10日' },
];

const CHART_DATA = [
  { name: '餐饮', value: 1200, color: '#E8A598' },
  { name: '购物', value: 800, color: '#B2C2B3' },
  { name: '居家', value: 500, color: '#A4B8C4' },
  { name: '出行', value: 300, color: '#D4C4B7' },
];

export default function LedgerTab() {
  const totalBudget = 5000;
  const spent = 2800;
  const remaining = totalBudget - spent;
  const progress = (spent / totalBudget) * 100;

  return (
    <div className="p-6 space-y-8 pb-24">
      {/* Budget Pool */}
      <section className="bg-morandi-surface rounded-3xl p-6 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-morandi-primary/5 rounded-full -mr-10 -mt-10" />
        <h2 className="text-sm font-medium text-morandi-text-light mb-1">本月生活费资金池</h2>
        <div className="flex items-end gap-2 mb-4">
          <span className="text-4xl font-semibold tracking-tight">¥{remaining.toFixed(2)}</span>
          <span className="text-xs text-morandi-text-light mb-1.5">剩余</span>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-morandi-text-light">
            <span>已用 ¥{spent}</span>
            <span>总额 ¥{totalBudget}</span>
          </div>
          <div className="h-2.5 bg-morandi-bg rounded-full overflow-hidden">
            <div 
              className="h-full bg-morandi-primary rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </section>

      {/* Chart Section */}
      <section>
        <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
          <span>支出分布</span>
          <span className="text-xs font-normal text-morandi-text-light bg-morandi-surface px-2 py-0.5 rounded-full">3月</span>
        </h3>
        <div className="bg-morandi-surface rounded-3xl p-6 shadow-sm flex flex-col items-center">
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={CHART_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {CHART_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
                  itemStyle={{ color: '#4A4A4A', fontSize: '14px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-4 mt-2">
            {CHART_DATA.map(item => (
              <div key={item.name} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-xs text-morandi-text-light">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Expenses */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium">共同花销</h3>
          <button className="text-xs text-morandi-primary font-medium">查看全部</button>
        </div>
        <div className="space-y-3">
          {MOCK_EXPENSES.map(expense => (
            <div key={expense.id} className="bg-morandi-surface p-4 rounded-2xl shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-morandi-bg flex items-center justify-center text-morandi-text-light">
                  {expense.category === 'food' && <Coffee size={18} />}
                  {expense.category === 'shopping' && <ShoppingBag size={18} />}
                  {expense.category === 'home' && <Home size={18} />}
                </div>
                <div>
                  <p className="font-medium text-sm">{expense.title}</p>
                  <p className="text-[10px] text-morandi-text-light mt-0.5">{expense.date} · {expense.payer === 'boy' ? '他' : '她'}支付</p>
                </div>
              </div>
              <span className="font-semibold text-sm">-¥{expense.amount}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Fixed Assets */}
      <section>
        <h3 className="text-lg font-medium mb-4">共同资产</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-morandi-surface p-5 rounded-3xl shadow-sm relative overflow-hidden">
            <Heart className="absolute -right-2 -bottom-2 w-16 h-16 text-morandi-primary/5" />
            <p className="text-xs text-morandi-text-light mb-1">恋爱小金库</p>
            <p className="text-lg font-semibold">¥12,500</p>
          </div>
          <div className="bg-morandi-surface p-5 rounded-3xl shadow-sm relative overflow-hidden">
            <Car className="absolute -right-2 -bottom-2 w-16 h-16 text-morandi-secondary/10" />
            <p className="text-xs text-morandi-text-light mb-1">购车基金</p>
            <p className="text-lg font-semibold">¥50,000</p>
          </div>
        </div>
      </section>

      {/* FAB */}
      <button className="fixed bottom-24 right-6 w-14 h-14 bg-morandi-primary text-white rounded-full shadow-lg flex items-center justify-center hover:scale-105 transition-transform active:scale-95 z-20">
        <Plus size={24} />
      </button>
    </div>
  );
}
