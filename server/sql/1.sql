CREATE TABLE profiles (
    uid uuid REFERENCES logins ON DELETE CASCADE,
    display_name VARCHAR(36),
    PRIMARY KEY (uid)
);

CREATE TABLE film_watchlists (
    uid uuid REFERENCES logins ON DELETE CASCADE,
    fid int,
    created_at timestamp DEFAULT current_timestamp,
    PRIMARY KEY (uid, fid)
);
CREATE TABLE series_watchlists (
    uid uuid REFERENCES logins ON DELETE CASCADE,
    sid int,
    created_at timestamp DEFAULT current_timestamp,
    PRIMARY KEY (uid, sid)
);

UPDATE db_version SET version = 2;
