CREATE TABLE users (
  id            SERIAL PRIMARY KEY,
  email         TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role          TEXT NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'owner'))
);

CREATE TABLE bookings (
  id      SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  date    DATE NOT NULL,
  hour    INTEGER NOT NULL CHECK (hour BETWEEN 6 AND 22),
  name    TEXT NOT NULL,
  phone   VARCHAR(10) NOT NULL,
  price   INTEGER NOT NULL,
  status  TEXT NOT NULL DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'cancelled'))
);

CREATE UNIQUE INDEX one_active_booking ON bookings (date, hour) WHERE status = 'confirmed';
