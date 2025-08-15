const UserList = [
  {
    id: 1,
    name: "John Doe",
    age: 30,
    nationality: "USA",
    friends: [{
      id: 2,
      name: "Jane Doe",
      age: 25
    }, {
      id: 3,
      name: "Bob Smith",
      age: 35
    }]
  },
  {
    id: 2,
    name: "Jane Doe",
    age: 25,
    nationality: "CANADA",
    friends: [{
      id: 1,
      name: "John Doe",
      age: 30
    }, {
      id: 3,
      name: "Bob Smith",
      age: 35
    }]
  },
  {
    id: 3,
    name: "Bob Smith",
    age: 35,
    nationality: "AUSTRALIA"
  },
  {
    id: 4,
    name: "Alice Johnson",
    age: 28,
    nationality: "GERMANY"
  },
  {
    id: 5,
    name: "Charlie Brown",
    age: 32,
    nationality: "FRANCE"
  },
]

const MovieList = [
  {
    id: 1,
    name: "The Shawshank Redemption",
    year: 1994,
    isInTheaters: true
  },
  {
    id: 2,
    name: "The Godfather",
    year: 1972,
    isInTheaters: false
  },
  {
    id: 3,
    name: "The Dark Knight",
    year: 2008,
    isInTheaters: true
  },
  {
    id: 4,
    name: "Inception",
    year: 2010,
    isInTheaters: true
  }
]

module.exports = {
  UserList,
  MovieList
}