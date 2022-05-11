CREATE TABLE logins (
    uid uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    login_name varchar(36) UNIQUE NOT NULL,
    salt bytea NOT NULL,
    password bytea NOT NULL
);

CREATE TABLE db_version (
    version int
);
INSERT INTO db_version VALUES (1);
