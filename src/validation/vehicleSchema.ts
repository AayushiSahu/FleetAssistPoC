import * as Yup from 'yup';

export const vehicleSchema = Yup.object({
  type: Yup.string().trim().required('Vehicle type is required.'),
  model: Yup.string().trim().required('Vehicle model is required.'),
});
