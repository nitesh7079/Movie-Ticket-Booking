// LocalStorage utility functions

// User Management
export const registerUser = (userData) => {
  const users = getUsers();
  const existingUser = users.find(user => user.email === userData.email);
  
  if (existingUser) {
    return { success: false, message: "User already exists" };
  }
  
  users.push(userData);
  localStorage.setItem('users', JSON.stringify(users));
  return { success: true, message: "Registration successful" };
};

export const loginUser = (email, password) => {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    localStorage.setItem('currentUser', JSON.stringify({ email: user.email, name: user.name }));
    return { success: true, user: { email: user.email, name: user.name } };
  }
  
  return { success: false, message: "Invalid credentials" };
};

export const logoutUser = () => {
  localStorage.removeItem('currentUser');
};

export const getCurrentUser = () => {
  const user = localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : null;
};

export const getUsers = () => {
  const users = localStorage.getItem('users');
  return users ? JSON.parse(users) : [];
};

// Booking Management
export const saveBooking = (bookingData) => {
  const bookings = getBookings();
  const booking = {
    id: Date.now(),
    ...bookingData,
    bookedAt: new Date().toISOString()
  };
  bookings.push(booking);
  localStorage.setItem('bookings', JSON.stringify(bookings));
  return booking;
};

export const getBookings = () => {
  const bookings = localStorage.getItem('bookings');
  return bookings ? JSON.parse(bookings) : [];
};

export const getUserBookings = (userEmail) => {
  const bookings = getBookings();
  return bookings.filter(booking => booking.userEmail === userEmail);
};
