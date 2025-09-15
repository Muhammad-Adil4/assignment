import React from 'react';

const StudentCard = ({ student, onNext, onPrev, isFirst, isLast }) => {
  return (
    <div className='flex flex-col gap-4 bg-white p-8 rounded-xl shadow-md w-80'>
      <h2 className='text-2xl font-semibold text-gray-700 text-center'>Student Info</h2>

      <div className='flex justify-between items-center border-b border-gray-200 pb-2'>
        <span className='text-gray-500 font-medium'>Roll Number</span>
        <span className='text-gray-800 font-semibold'>{student.id}</span>
      </div>

      <div className='flex justify-between items-center border-b border-gray-200 pb-2'>
        <span className='text-gray-500 font-medium'>Name</span>
        <span className='text-gray-800 font-semibold'>{student.name}</span>
      </div>

      <div className='flex justify-between items-center border-b border-gray-200 pb-2'>
        <span className='text-gray-500 font-medium'>Grade</span>
        <span className='text-gray-800 font-semibold'>{student.grade}</span>
      </div>

      <div className='flex justify-between items-center border-b border-gray-200 pb-2'>
        <span className='text-gray-500 font-medium'>Class</span>
        <span className='text-gray-800 font-semibold'>{student.class}</span>
      </div>

      <div className='flex justify-between mt-6'>
        <button
          onClick={onPrev}
          className={`p-3 rounded-lg text-white font-medium transition 
                      ${isFirst ? 'bg-gray-300 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600'}`}
          disabled={isFirst}
        >
          Previous
        </button>
        <button
          onClick={onNext}
          className={`p-3 rounded-lg text-white font-medium transition 
                      ${isLast ? 'bg-gray-300 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600'}`}
          disabled={isLast}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default StudentCard;
