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
