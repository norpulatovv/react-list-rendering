import React from 'react'


const Card = ({title, job, img}) => {
    return (
        <div className='w-[635px] h-[150px] bg-[#F6F6F6] shadow-lg rounded-[20px] flex items-center flex-wrap'>
            <div className='w-[135px] ml-[20px] h-[135px] rounded-[50%] bg-[#FDE9CB] flex items-center flex-col justify-center'>
                <img src={img} alt="" />
            </div>
            <div>
                <h1 className='text-[#000000] pl-[10px] text-[32px] font-normal'>{title}</h1>
                <p className='text-[#8E8080] text-[24px] pl-[10px] font-normal'>{job}</p>
            </div>
        </div>
    )
}

export default Card
