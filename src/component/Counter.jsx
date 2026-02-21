import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import {decrement, increment, incrementByValue} from "../redux/features/counter/counterSlice";

const Counter = () => {
    const {count} = useSelector((state)=> state.counter);
    const dispatch = useDispatch()
  return (
    <div className='border-1 border-purple-500 w-[400px] h-[300px]'>
        <div className='flex gap-2 w-1/2 mx-auto pt-5'>
            <button onClick={()=> dispatch(increment())} className='bg-amber-800'>Minus</button>
            <div className='mt-2'>
                <h2 className='text-red-500 text-2xl'>{count}</h2>
            </div>
            <button onClick={()=> dispatch(decrement())} className='text-orange-500'>Plus</button>
        </div>
        <button onClick={()=> dispatch(incrementByValue(3))} className='bg-cyan-500'>incrementByValue</button>
    </div>
  )
}

export default Counter