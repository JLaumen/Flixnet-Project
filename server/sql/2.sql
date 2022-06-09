CREATE TABLE followers (
    uid uuid REFERENCES logins ON DELETE CASCADE,
    followee uuid REFERENCES logins ON DELETE CASCADE,
    PRIMARY KEY(uid, followee)
);

UPDATE db_version SET version = 3;
