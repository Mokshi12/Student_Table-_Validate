export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateStudent({ name, email, age }) {
  const errors = {};

  if (!name.trim()) {
    errors.name = 'Name is required.';
  } else if (name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!email.trim()) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  const ageNum = Number(age);
  if (!age && age !== 0) {
    errors.age = 'Age is required.';
  } else if (!Number.isInteger(ageNum) || ageNum < 1 || ageNum > 120) {
    errors.age = 'Age must be a whole number between 1 and 120.';
  }

  return { isValid: Object.keys(errors).length === 0, errors };
}
