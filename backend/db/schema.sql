
DROP TABLE IF EXISTS meditation;
DROP TABLE IF EXISTS favorite;
DROP TABLE IF EXISTS search;

DROP TABLE IF EXISTS account;

CREATE TABLE account (
    account_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    photo_path TEXT
);


CREATE TABLE IF NOT EXISTS bench (
    bench_id TEXT PRIMARY KEY,
    type VARCHAR(100) NOT NULL,
    name VARCHAR(100),
    latitude FLOAT NOT NULL,
    longitude FLOAT NOT NULL,
    backrest BOOLEAN,
    material VARCHAR(100),
    seats INT
);


CREATE TABLE search (
    search_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    account_id INT NOT NULL REFERENCES account(account_id),
    created_at TIMESTAMP DEFAULT NOW(),
    latitude FLOAT NOT NULL,
    longitude FLOAT NOT NULL,
    radius FLOAT NOT NULL
);


CREATE TABLE favorite (
    favorite_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    account_id INT NOT NULL REFERENCES account(account_id),
    bench_id TEXT NOT NULL REFERENCES bench(bench_id),
    bench_name VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW()
);


CREATE TABLE meditation (
    meditation_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    account_id INT NOT NULL REFERENCES account(account_id),
    time_spent INT NOT NULL,
    coins_earned INT NOT NULL,
    bench_id TEXT NOT NULL REFERENCES bench(bench_id),
    created_at TIMESTAMP DEFAULT NOW()
);


CREATE TABLE IF NOT EXISTS shade (
    shade_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    bench_id TEXT NOT NULL,
    day_time TIMESTAMP NOT NULL,
    shade VARCHAR(100) NOT NULL,
    UNIQUE (bench_id, day_time)
);