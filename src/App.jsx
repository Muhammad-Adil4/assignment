import React, { useState } from 'react';
import StudentCard from './component/child';
import toast, { Toaster } from 'react-hot-toast';

const App = () => {
  const students = [
    { id: '1', name: 'Ali Khan', grade: 'A+', class: '10-A' },
    { id: '2', name: 'Sara Ahmed', grade: 'A', class: '10-B' },
    { id: '3', name: 'Omar Farooq', grade: 'A-', class: '10-A' },
    { id: '4', name: 'Hina Malik', grade: 'B+', class: '10-C' },
    { id: '5', name: 'Zain Shah', grade: 'B', class: '10-B' },
    { id: '6', name: 'Ayesha Tariq', grade: 'A', class: '10-C' },
    { id: '7', name: 'Danish Iqbal', grade: 'B-', class: '10-A' },
    { id: '8', name: 'Fatima Noor', grade: 'A-', class: '10-B' },
    { id: '9', name: 'Hamza Ali', grade: 'B+', class: '10-C' },
    { id: '10', name: 'Mariam Khan', grade: 'A+', class: '10-A' },
  ];

  const [currentIndex, setCurrentIndex] = useState(null);
  const [searchId, setSearchId] = useState('');

  const handleNext = () => {
    if (currentIndex !== null) {
      setCurrentIndex((prev) => (prev < students.length - 1 ? prev + 1 : prev));
    }
  };

  const handlePrev = () => {
    if (currentIndex !== null) {
      setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
    }
  };

  const handleSearch = () => {
    const index = students.findIndex((s) => s.id === searchId.trim());
    if (index !== -1) {
      setCurrentIndex(index);
      toast.success(`Student ${students[index].name} found!`);
    } else {
      toast.error('Student not found!');
    }
  };

  return (
    <div className='h-screen flex flex-col justify-center items-center bg-gray-50 gap-8 px-4'>
      <Toaster position="top-right" reverseOrder={false} />

      <div className='text-center'>
        <h1 className='text-3xl font-bold text-gray-800'>Find Student by Roll Number</h1>
        <p className='text-gray-600 mt-2'>Student Find karna ka liya Roll Number daalain</p>
      </div>

      <div className='flex gap-2'>
        <input
          type="text"
          placeholder="Enter Roll Number"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
          className='p-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300'
        />
        <button
          onClick={handleSearch}
          className='bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition font-semibold'
        >
          Find
        </button>
      </div>

      {currentIndex !== null ? (
        <StudentCard
          student={students[currentIndex]}
          onNext={handleNext}
          onPrev={handlePrev}
          isFirst={currentIndex === 0}
          isLast={currentIndex === students.length - 1}
        />
      ) : (
        <div className='bg-white p-8 rounded-xl shadow-md w-80 text-center text-gray-500'>
          No student selected. Please search by Roll Number.
        </div>
      )}
    </div>
  );
};

export default App;
