const { gql } = require('apollo-server');

module.exports = gql`
  enum Nationality {
    USA
    CANADA
    AUSTRALIA
    GERMANY
    FRANCE
  }

  type Query
  type Mutation
`;
