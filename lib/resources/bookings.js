'use strict';
// Generated from the Orkosi public API by scripts/public-sdk in the Orkosi platform repository. Do not edit.

const e = encodeURIComponent;

/** The appointment book of a product: services, team, free times, appointments and clients */
module.exports = (client) => ({
  /**
   * The services that can be booked
   * GET /bookings/services
   * Query: product_id
   */
  listBookingServices: (query) => client.request('GET', '/bookings/services', { query }),

  /**
   * The team members that can be given an appointment
   * GET /bookings/staff
   * Query: product_id
   */
  listBookingStaff: (query) => client.request('GET', '/bookings/staff', { query }),

  /**
   * The free times of a service, day by day
   * GET /bookings/availability
   * Query: product_id, service_id, staff_id, from, days
   */
  getBookingAvailability: (query) => client.request('GET', '/bookings/availability', { query }),

  /**
   * The appointments, by start time
   * GET /bookings/appointments
   * Query: product_id, from, to, status, staff_id, include_cancelled, limit, offset
   */
  listBookingAppointments: (query) => client.request('GET', '/bookings/appointments', { query }),

  /**
   * Book a client into a free time
   * POST /bookings/appointments
   * Query: product_id
   */
  createBookingAppointment: (body, query) => client.request('POST', '/bookings/appointments', { body, query }),

  /**
   * One appointment, by its id or its reference code
   * GET /bookings/appointments/{id}
   * Query: product_id
   */
  getBookingAppointment: (id, query) => client.request('GET', `/bookings/appointments/${e(id)}`, { query }),

  /**
   * Move an appointment, hand it to someone else, mark it or edit its note
   * PATCH /bookings/appointments/{id}
   * Query: product_id
   */
  updateBookingAppointment: (id, body, query) =>
    client.request('PATCH', `/bookings/appointments/${e(id)}`, { body, query }),

  /**
   * Cancel an appointment
   * POST /bookings/appointments/{id}/cancel
   * Query: product_id
   */
  cancelBookingAppointment: (id, body, query) =>
    client.request('POST', `/bookings/appointments/${e(id)}/cancel`, { body, query }),

  /**
   * The clients of the business, by name
   * GET /bookings/clients
   * Query: product_id, q, limit, offset
   */
  listBookingClients: (query) => client.request('GET', '/bookings/clients', { query }),
});
