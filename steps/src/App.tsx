import React, { useState } from 'react';
import './App.css';
import TrackerControls from './components/TrackerControls';
import type { Entry } from './types';
import TrackerLog from './components/TrackerLog';

function App() {
  const [data, setData] = useState<Entry[]>([]);

  const onTrackerDataSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const rawDate = formData.get('date') as string;
    if (!rawDate) {
      return;
    }
    const date = new Date(rawDate);
    const distance = Number(formData.get('distance'));
    if (distance < 0) {
      return;
    }

    setData((prevData) => {
      const existingEntryIndex = prevData.findIndex(
        dataEntry => dataEntry.date.getTime() === date.getTime()
      );

      let newData: Entry[];
      
      if (existingEntryIndex >= 0) {
        newData = prevData.map((entry, index) => {
          return index === existingEntryIndex 
            ? { ...entry, distance: entry.distance + distance }
            : entry
          ;
        });
      } else {
        newData = [...prevData, { date, distance }];
      }

      return newData.sort((entryA, entryB) => {
        return entryA.date < entryB.date ? 1 : -1;
      });
    });
  };

  const onRemoveEntry = (date: Date): void => {
    setData((prevData) => prevData.filter((entry) => {
      return entry.date.getTime() !== date.getTime();
    }));
  };

  return (
    <div className="app">
      <div className="tracker">
        <TrackerControls onTrackerDataSubmit={onTrackerDataSubmit} />
        <TrackerLog
          data={data}
          onRemoveEntry={onRemoveEntry}
        />
      </div>
    </div>
  )
}

export default App;
