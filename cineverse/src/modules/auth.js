const STORAGE_USERS = 'cineverse_users';
const STORAGE_CURRENT_USER = 'cineverse_current_user';
const STORAGE_BOOKINGS = 'cineverse_bookings';

const initAuthStorage = () => {
  if (!localStorage.getItem(STORAGE_USERS)) {
    const demoUser = {
      id: '1',
      name: 'Utilizator Demo',
      email: 'demo@cineverse.md',
      password: btoa('demo123'),
      phone: '+373 69 123 456',
    };
    localStorage.setItem(STORAGE_USERS, JSON.stringify([demoUser]));
  }
  if (!localStorage.getItem(STORAGE_BOOKINGS)) {
    localStorage.setItem(STORAGE_BOOKINGS, JSON.stringify([]));
  }
};

const getUsers = () => {
  return JSON.parse(localStorage.getItem(STORAGE_USERS) || '[]');
};

const saveUsers = (users) => {
  localStorage.setItem(STORAGE_USERS, JSON.stringify(users));
};

// Obține userul curent
export const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem(STORAGE_CURRENT_USER));
};

const setCurrentUser = (user) => {
  if (user) {
    const safeUser = { ...user };
    delete safeUser.password;
    localStorage.setItem(STORAGE_CURRENT_USER, JSON.stringify(safeUser));
  } else {
    localStorage.removeItem(STORAGE_CURRENT_USER);
  }
};

export const isAuthenticated = () => {
  return getCurrentUser() !== null;
};

// Înregistrare user nou
export const register = (name, email, password, confirmPassword) => {
  if (!name || !email || !password) {
    return { success: false, message: 'Toate câmpurile sunt obligatorii.' };
  }

  if (password !== confirmPassword) {
    return { success: false, message: 'Parolele nu coincid.' };
  }

  if (password.length < 6) {
    return { success: false, message: 'Parola trebuie să aibă cel puțin 6 caractere.' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { success: false, message: 'Email invalid.' };
  }

  const users = getUsers();
  if (users.some((u) => u.email === email)) {
    return { success: false, message: 'Acest email este deja înregistrat.' };
  }

  const newUser = {
    id: Date.now().toString(),
    name: name.trim(),
    email: email.trim(),
    password: btoa(password),
    phone: '',
  };

  users.push(newUser);
  saveUsers(users);
  setCurrentUser(newUser);

  return { success: true, message: 'Înregistrare reușită!' };
};

export const login = (email, password) => {
  if (!email || !password) {
    return { success: false, message: 'Completează toate câmpurile.' };
  }

  const users = getUsers();
  const user = users.find((u) => u.email === email && u.password === btoa(password));

  if (!user) {
    return { success: false, message: 'Email sau parolă incorectă.' };
  }

  setCurrentUser(user);
  return { success: true, message: 'Autentificare reușită!' };
};

export const logout = () => {
  setCurrentUser(null);
  return { success: true };
};

export const updateProfile = (name, email, phone, newPassword) => {
  const currentUser = getCurrentUser();
  if (!currentUser) {
    return { success: false, message: 'Nu ești autentificat.' };
  }

  if (!name || name.trim() === '') {
    return { success: false, message: 'Numele nu poate fi gol.' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    return { success: false, message: 'Email invalid.' };
  }

  const users = getUsers();
  const emailExists = users.some((u) => u.email === email && u.id !== currentUser.id);
  if (emailExists) {
    return { success: false, message: 'Acest email este deja folosit de un alt cont.' };
  }

  if (phone && phone.trim() !== '') {
    const phoneRegex = /^[+0-9\s\-()]{8,20}$/;
    if (!phoneRegex.test(phone)) {
      return { success: false, message: 'Numărul de telefon nu este valid.' };
    }
  }

  if (newPassword && newPassword.length > 0) {
    if (newPassword.length < 6) {
      return { success: false, message: 'Parola nouă trebuie să aibă cel puțin 6 caractere.' };
    }
  }

  const userIndex = users.findIndex((u) => u.id === currentUser.id);

  if (userIndex === -1) {
    return { success: false, message: 'Utilizator negăsit.' };
  }

  users[userIndex].name = name.trim();
  users[userIndex].email = email.trim();
  users[userIndex].phone = phone?.trim() || '';

  if (newPassword && newPassword.length >= 6) {
    users[userIndex].password = btoa(newPassword);
  }

  saveUsers(users);
  setCurrentUser(users[userIndex]);

  return { success: true, message: 'Profil actualizat cu succes!' };
};

export const getUserBookings = () => {
  const currentUser = getCurrentUser();
  if (!currentUser) return [];

  const bookings = JSON.parse(localStorage.getItem(STORAGE_BOOKINGS) || '[]');
  return bookings
    .filter((b) => b.userId === currentUser.id)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
};

export const addBooking = (booking) => {
  const currentUser = getCurrentUser();
  if (!currentUser) return { success: false, message: 'Nu ești autentificat.' };

  const bookings = JSON.parse(localStorage.getItem(STORAGE_BOOKINGS) || '[]');
  const newBooking = {
    id: Date.now().toString(),
    userId: currentUser.id,
    ...booking,
    createdAt: new Date().toISOString(),
  };

  bookings.push(newBooking);
  localStorage.setItem(STORAGE_BOOKINGS, JSON.stringify(bookings));

  return { success: true, booking: newBooking };
};

export const cancelBooking = (bookingId) => {
  const currentUser = getCurrentUser();
  if (!currentUser) return { success: false, message: 'Nu ești autentificat.' };

  const bookings = JSON.parse(localStorage.getItem(STORAGE_BOOKINGS) || '[]');
  const bookingIndex = bookings.findIndex((b) => b.id === bookingId && b.userId === currentUser.id);

  if (bookingIndex === -1) {
    return { success: false, message: 'Rezervare negăsită.' };
  }

  bookings.splice(bookingIndex, 1);
  localStorage.setItem(STORAGE_BOOKINGS, JSON.stringify(bookings));

  return { success: true, message: 'Rezervare anulată cu succes.' };
};

initAuthStorage();
