import {useEffect, useState} from 'react';
import DateField from './DateField.jsx';

export default function RoomsView({onBookRoom}) {
  const [date, setDate] = useState('2027-03-15');
  const [minPeople, setMinPeople] = useState('');
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');

    fetch(`/api/rooms?date=${encodeURIComponent(date)}`)
      .then((response) => {
        if (!response.ok) throw new Error('Không tải được danh sách phòng');
        return response.json();
      })
      .then((data) => {
        if (!cancelled) setRooms(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [date]);

  const trimmedMin = minPeople.trim();
  const parsedMin = Number(trimmedMin);
  const capacityError =
    trimmedMin !== '' && (Number.isNaN(parsedMin) || parsedMin < 0)
      ? 'Số người dự họp phải là số không âm'
      : '';
  const visibleRooms =
    trimmedMin === '' || capacityError
      ? rooms
      : rooms.filter((room) => room.capacity >= parsedMin);

  return (
    <section className="page-section">
      <h1 className="page-title">Phòng họp</h1>

      <div className="filter-bar">
        <DateField
          value={date}
          onChange={setDate}
          prefix="Ngày: "
          className="date-pill"
          ariaLabel="Lọc theo ngày"
        />
        <label className="capacity-filter">
          <span>Số người tối thiểu:</span>
          <input
            type="text"
            inputMode="numeric"
            value={minPeople}
            onChange={(event) => setMinPeople(event.target.value)}
            placeholder="Tất cả"
            aria-label="Lọc theo số người"
            className="capacity-input"
          />
        </label>
      </div>

      {capacityError && <p className="feedback error">{capacityError}</p>}
      {error && <p className="feedback error">{error}</p>}

      {loading ? (
        <p className="muted-text">Đang tải danh sách phòng...</p>
      ) : (
        <div className="card-grid">
          {visibleRooms.map((room) => {
            const slots = room.bookedSlots || [];
            return (
              <article key={room.id} className="card">
                <h2 className="card-title">{room.name}</h2>
                <p className="card-meta">Sức chứa: {room.capacity} người</p>
                <div className="slot-list">
                  {slots.length === 0 ? (
                    <p className="slot-empty">Còn trống cả ngày</p>
                  ) : (
                    slots.map((slot, index) => (
                      <p key={`${slot.startTime}-${slot.endTime}-${index}`} className="slot-booked">
                        {slot.startTime}–{slot.endTime} đã đặt
                      </p>
                    ))
                  )}
                </div>
                <div className="card-actions">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => onBookRoom(String(room.id), date)}
                  >
                    Đặt phòng này
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
