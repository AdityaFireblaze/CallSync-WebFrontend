import React, { useState, useEffect } from 'react';
import CallRecordingsHeader from '../../../components/Manage/CallRecordings/CallRecordingsHeader';
import CallRecordingsStats from '../../../components/Manage/CallRecordings/CallRecordingsStats';
import CallRecordingsFilters from '../../../components/Manage/CallRecordings/CallRecordingsFilters';
import CallRecordingsTable from '../../../components/Manage/CallRecordings/CallRecordingsTable';
import { listCallRecordings } from '../../../api/callRecordings';
import { deleteCallRecording } from '../../../api/callRecordings';

const CallRecordingsPage = () => {
  const [selectedEmployeeTags, setSelectedEmployeeTags] = useState('');
  const [selectedEmployees, setSelectedEmployees] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [clientNumber, setClientNumber] = useState('');
  const [recordings, setRecordings] = useState([]);

  useEffect(() => {
    let mounted = true;
    listCallRecordings()
      .then((data) => mounted && setRecordings(data))
      .catch((err) => console.error('Load recordings error', err));
    return () => (mounted = false);
  }, []);

  const handleDeleteRecording = async (id) => {
    if (!confirm('Delete this recording?')) return;
    try {
      await deleteCallRecording(id);
      const data = await listCallRecordings();
      setRecordings(data);
    } catch (err) { console.error(err); alert('Delete failed'); }
  };

  const handleApply = () => {
    // Apply filters logic here
    console.log('Applying filters:', {
      selectedEmployeeTags,
      selectedEmployees,
      startDate,
      endDate,
      clientNumber
    });
  };

  const handleReset = () => {
    setSelectedEmployeeTags('');
    setSelectedEmployees('');
    setStartDate('');
    setEndDate('');
    setClientNumber('');
  };

  return (
    <div>
      <CallRecordingsHeader />
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
        <div className="lg:col-span-1">
          <CallRecordingsStats usedSpace={0} totalSpace={5} />
        </div>
        <div className="lg:col-span-3">
          <CallRecordingsFilters
            selectedEmployeeTags={selectedEmployeeTags}
            onEmployeeTagsChange={setSelectedEmployeeTags}
            selectedEmployees={selectedEmployees}
            onEmployeesChange={setSelectedEmployees}
            startDate={startDate}
            onStartDateChange={setStartDate}
            endDate={endDate}
            onEndDateChange={setEndDate}
            clientNumber={clientNumber}
            onClientNumberChange={setClientNumber}
            onApply={handleApply}
            onReset={handleReset}
          />
        </div>
      </div>

      <CallRecordingsTable recordings={recordings} onDelete={handleDeleteRecording} />
    </div>
  );
};

export default CallRecordingsPage;
