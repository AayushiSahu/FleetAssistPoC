import * as Yup from 'yup';

export const driverSchema = Yup.object({
  name: Yup.string().trim().required('Driver name is required.'),
  licenseNumber: Yup.string().trim().required('License number is required.'),
  phone: Yup.string().trim().required('Phone number is required.'),
});