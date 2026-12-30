export function parseMinCapacity(rawValue) {
  const trimmed = String(rawValue ?? '').trim();
  if (trimmed === '') {
    return {minCapacity: null, error: ''};
  }
  if (!/^\d+$/.test(trimmed)) {
    return {minCapacity: null, error: 'Số người dự họp phải là số nguyên dương (từ 1 trở lên)'};
  }
  const parsed = Number(trimmed);
  if (parsed < 1) {
    return {minCapacity: null, error: 'Số người dự họp phải từ 1 trở lên'};
  }
  return {minCapacity: parsed, error: ''};
}

export function filterRoomsByCapacity(rooms, minCapacity) {
  if (minCapacity === null) return rooms;
  return rooms.filter((room) => room.capacity >= minCapacity);
}
