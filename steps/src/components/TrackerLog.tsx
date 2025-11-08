import React from "react";
import type { Entry } from "../types";

type TrackerLogProps = {
  data: Entry[];
  onRemoveEntry: (date: Date) => void;
};

function formatDate(date: Date): string {
  return date.toLocaleDateString('ru-RU');
}

function formatDistance(distance: number): number {
  return Number(distance.toFixed(10));
}

function TrackerLog({ data, onRemoveEntry }: TrackerLogProps) {
  return (
    <div className="tracker__log">
      <table className="tracker__table">
        <thead>
          <tr>
            <th>Дата (ДД.ММ.ГГ)</th>
            <th>Пройдено, км.</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {data.map((entry) => (
            <tr key={entry.date.getTime()}>
              <td>{formatDate(entry.date)}</td>
              <td>{formatDistance(entry.distance)}</td>
              <td>
                <button
                  onClick={() => onRemoveEntry(entry.date)}
                  className="tracker__remove-button"
                >
                  Удалить
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TrackerLog;
