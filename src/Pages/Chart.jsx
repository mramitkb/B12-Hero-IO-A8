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
                    width={500}
                    height={400}
                    data={ratings}
                    margin={{
                        top: 20,
                        right: 20,
                        bottom: 20,
                        left: 20,
                    }}
                >
                    <CartesianGrid stroke='#f5f5f5'></CartesianGrid>
                    <XAxis type='number' />
                    <YAxis dataKey="name" type="category" scale="auto" reversed/>
                    <Tooltip />
                    <Legend />
                    <Area dataKey="name" fill="#8884d8" stroke="#8884d8" />
                    <Bar dataKey="count" barSize={20} fill="#F81" />
                </ComposedChart>
            </ResponsiveContainer>
        </div>
    );
};

export default Chart;