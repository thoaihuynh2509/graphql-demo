const { mergeTypeDefs } = require('@graphql-tools/merge');

const userTypeDefs = require('./modules/user/typeDefs');
const movieTypeDefs = require('./modules/movie/typeDefs');
const commonTypeDefs = require('./modules/common/typeDefs');

const typeDefs = mergeTypeDefs([
  commonTypeDefs,
  userTypeDefs,
  movieTypeDefs
]);

module.exports = typeDefs;
