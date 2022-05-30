CREATE TABLE logins (
    uid uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    login_name varchar(36) UNIQUE NOT NULL,
    salt bytea NOT NULL,
    password bytea NOT NULL
);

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

CREATE TABLE user_film_genres (
	uid uuid REFERENCES logins ON DELETE CASCADE,
	fgid int,
	PRIMARY KEY (uid, fgid)
);
CREATE TABLE user_series_genres (
    uid uuid REFERENCES logins ON DELETE CASCADE,
    sgid int,
    PRIMARY KEY (uid, sgid)
);

CREATE TABLE watched_films (
	uid uuid REFERENCES logins ON DELETE CASCADE,
	fid int,
    created_at timestamp DEFAULT current_timestamp,
	PRIMARY KEY (uid, fid)
);
CREATE TABLE watched_series (
    uid uuid REFERENCES logins ON DELETE CASCADE,
    sid int,
    created_at timestamp DEFAULT current_timestamp,
    PRIMARY KEY (uid, sid)
);


CREATE TABLE db_version (
    version int
);
INSERT INTO db_version VALUES (2);
