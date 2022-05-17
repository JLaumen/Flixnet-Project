# Research & Development 2022
[![pipeline status](https://gitlab.science.ru.nl/martkoster/rnd2022/badges/main/pipeline.svg)](https://gitlab.science.ru.nl/martkoster/rnd2022/-/commits/main)


https://www.overleaf.com/1947937918gbqqrgfddnfw

## Prerequisites
You'll need to install [git](https://git-scm.com/), [Node.js](https://nodejs.org/en/) and [PostgreSQL](https://www.postgresql.org/).
You also want an IDE, such as WebStorm (free for students through the GitHub Student Pack).

You should probably set up a user and a database with PostgreSQL.

## Getting started
First you need to clone this repository to your own computer. You can choose one of the following
```shell
git clone https://gitlab.science.ru.nl/martkoster/rnd2022.git # if you don't have ssh set up
git clone git@github.com:martkoster/rnd2022.git # if you do want to bother with ssh
```
Now you can `cd` into `rnd2022` and see the code.

Before you can do anything useful with the code, you need to run
```shell
npm install
```
Once that has finished, you can run the following scripts:
```shell
npm run start # run the server
npm run serve # run a client development server
npm run build # build the client (for use with just the server) 
```
Alternatively, if you're using WebStorm, you can use the run configurations
from this repository.

To work on the client, you will probably need the development server for the
client as well as the actual API.

Before you run the server, create a file called `config.json`:
```json
{
  "db": {
    ...
  }
}
```
The `db` section is passed to node-postgres, so you can enter your
database credentials there.

## Working with git
Please read up on git yourself a bit, these are the things you'll do most.

### Working on a new feature
You should work on new features on a new branch, so that the code in the `main` branch
won't break. To create a new branch, you can run
```shell
git checkout -b <name>
```

### Getting changes
If someone else works on the code and pushes their changes to a branch you want to work on,
you need to pull these changes.
```
git pull
```

### Pushing your own changes
If you have working code, you should commit it and push it to your new branch. 
```shell
git add <file>
...
git commit -m "You can type a commit message here"
```

### Pushing commits
If you want to share your code to this repository, you can push your changes.
```shell
git push origin <your branch>
```
Make sure to pull incoming changes before you push anything.

### Merging branches
Once a feature is ready, you can create a merge request for your branch, so
that it can be reviewed by others and then merged into `main`.

Happy R&D'ing :)
