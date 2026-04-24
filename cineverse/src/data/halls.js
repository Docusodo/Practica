export const halls = [
  { id: 1, name: 'Sala 1', rows: 10, seatsPerRow: 14, vipRows: [5, 6] },
  { id: 2, name: 'Sala 2', rows: 8, seatsPerRow: 12, vipRows: [4, 5] },
  { id: 3, name: 'Sala 3', rows: 12, seatsPerRow: 16, vipRows: [6, 7, 8] },
];

export const getHallById = (id) => halls.find((hall) => hall.id === id);
