// Owner: Sujan. Example service - every feature gets one like this.
// Pages call these functions and never import the JSON directly.
import events from '../mocks/events.json';
import { mockRequest } from './mockApi';

export const eventsService = {
  getAll: () => mockRequest(events),
  getById: (id) => mockRequest(events.find((e) => e.id === Number(id)) || null),
  // Later: getAll: () => fetch(`${API_URL}/events`).then((r) => r.json())
};
