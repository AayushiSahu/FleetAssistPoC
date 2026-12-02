import * as Yup from 'yup';

export const tripSchema = Yup.object({
  driverId: Yup.string().trim().required('Select a driver.'),
  vehicleId: Yup.string().trim().required('Select a vehicle.'),
  source: Yup.string().trim().required('Enter a source location.'),
  destination: Yup.string().trim().required('Enter a destination.'),
  date: Yup.string().trim().required('Enter a trip date.'),
});