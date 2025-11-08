import React from "react";

type TrackerControlsProps = {
  onTrackerDataSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}

function TrackerControls({ onTrackerDataSubmit }: TrackerControlsProps) {
  return (
    <div className="tracker__controls">
      <form onSubmit={onTrackerDataSubmit}>
        <div className="tracker__control">
          <label htmlFor="date">Дата</label>
          <input type="date" name="date" />
        </div>
        <div className="tracker__control">
          <label htmlFor="distance">Пройдено, км.</label>
          <input type="number" name="distance" step="any" />
        </div>
        <div className="tracker__control">
          <button type="submit">OK</button>
        </div>
      </form>
    </div>
  );
}

export default TrackerControls
