CREATE TABLE profiles (
	uid uuid REFERENCES logins ON DELETE CASCADE,
	display_name VARCHAR(36),
	PRIMARY KEY (uid)
);

CREATE TABLE watchlist (
	uid uuid REFERENCES logins ON DELETE CASCADE,
	fid int,
	PRIMARY KEY (uid, fid)
);

CREATE TABLE genre_list (
	uid uuid REFERENCES logins ON DELETE CASCADE,
	gid int NOT NULL,
	PRIMARY KEY (uid, gid)
);

CREATE TABLE watched_films (
	uid uuid REFERENCES logins ON DELETE CASCADE,
	fid int NOT NULL,
	PRIMARY KEY (uid, fid)
);


UPDATE db_version SET version = 2;
