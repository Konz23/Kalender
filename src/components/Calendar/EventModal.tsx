import { useState, type FormEvent } from "react";
import { useData } from "../../context/DataContext";

interface EventModalProps {
  date: string;
  onClose: () => void;
}

export function EventModal({ date, onClose }: EventModalProps) {
  const { addEvent } = useData();
  const [title, setTitle] = useState("");
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("10:00");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    addEvent({
      title: title.trim(),
      date,
      startTime,
      endTime: endTime > startTime ? endTime : startTime,
    });
    onClose();
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>Neuer Termin</h3>
        <form onSubmit={handleSubmit}>
          <label>
            Titel
            <input
              autoFocus
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="z.B. Zahnarzttermin"
            />
          </label>
          <div className="field-row">
            <label>
              Von
              <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
            </label>
            <label>
              Bis
              <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
            </label>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Abbrechen
            </button>
            <button type="submit" className="btn-primary">
              Speichern
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
