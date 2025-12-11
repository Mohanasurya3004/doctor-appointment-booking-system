import axios from 'axios';
const API = 'http://localhost:4000/api';

export const listDoctors = async () => {
  try {
    const r = await axios.get(API + '/doctors');
    return r.data;
  } catch (e) {
    console.error(e);
    return null;
  }
};

export const listSlots = async (doctorId) => {
  const r = await axios.get(API + '/slots/doctor/' + doctorId);
  return r.data;
};

export const bookAppointment = async (slotId, patient) => {
  const r = await axios.post(API + '/appointments', { slot_id: slotId, patient });
  return r.data;
};
