import React from 'react';
import {
  ComposedChart,
  Area,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';


const Chart = ({ratings}) => {
    
    return (
        <div className='h-80'>
            <ResponsiveContainer>
                <ComposedChart
                    layout='vertical'
                    data={ratings}
                >
                    <CartesianGrid stroke='#f5f5f5'></CartesianGrid>
                    <XAxis type='number'/>
                    <YAxis dataKey="name" type="category" scale="auto" axisLine={false} tickLine={false} reversed/>
                    <Tooltip />
                    <Legend />
                    <Area dataKey="name" fill="#8884d8" stroke="#8884d8" />
                    <Bar dataKey="count" barSize={20} fill="#6A56E1" />
                </ComposedChart>
            </ResponsiveContainer>
        </div>
    );
};

export default Chart;