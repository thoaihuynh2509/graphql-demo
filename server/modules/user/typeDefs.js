const { gql } = require('apollo-server');

module.exports = gql`
  type User {
    id: ID!
    name: String!
    age: Int!
    nationality: Nationality
    friends: [User!]!
    favoriteMovies: [Movie!]!
  }

  input CreateUserInput {
    name: String!
    age: Int = 18
    nationality: Nationality = USA
  }

  input UpdateUserInput {
    name: String
    age: Int
    nationality: Nationality
  }

  type UsersResultSuccess {
    data: [User!]!
  }

  type UsersResultError {
    message: String!
  }

  union UsersResult = UsersResultSuccess | UsersResultError

  extend type Query {
    users: UsersResult
    user(id: ID!): User
  }

  extend type Mutation {
    createUser(input: UpdateUserInput!): User
    updateUser(id: ID!, input: UpdateUserInput!): User
    deleteUser(id: ID!): User
  }
`;
