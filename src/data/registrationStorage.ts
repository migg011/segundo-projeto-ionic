export interface Registration {
  name: string;
  email: string;
  phone: string;
}

const STORAGE_KEY = 'registrations';

export const getRegistrations = (): Registration[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(
      (item): item is Registration =>
        item !== null &&
        typeof item === 'object' &&
        typeof (item as Registration).name === 'string' &&
        typeof (item as Registration).email === 'string' &&
        typeof (item as Registration).phone === 'string',
    );
  } catch {
    return [];
  }
};

export const saveRegistration = (registration: Registration): void => {
  const registrations = getRegistrations();
  registrations.push(registration);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(registrations));
};

export const updateRegistration = (index: number, registration: Registration): void => {
  const registrations = getRegistrations();
  if (!Number.isInteger(index) || index < 0 || index >= registrations.length) {
    return;
  }

  const updated = registrations.map((item, itemIndex) => (itemIndex === index ? registration : item));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};

export const removeRegistration = (index: number): void => {
  const registrations = getRegistrations();
  if (!Number.isInteger(index) || index < 0 || index >= registrations.length) {
    return;
  }

  const remaining = registrations.filter((_, itemIndex) => itemIndex !== index);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(remaining));
};
