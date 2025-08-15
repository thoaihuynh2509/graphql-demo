const { gql } = require('apollo-server');

module.exports = gql`
  type Movie {
    id: ID!
    name: String!
    year: Int!
    isInTheaters: Boolean
  }

  extend type Query {
    movies: [Movie!]!
    movie(name: String!): Movie!
  }
`;
