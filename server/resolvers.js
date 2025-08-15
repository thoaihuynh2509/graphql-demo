const { mergeResolvers } = require('@graphql-tools/merge');

const userResolvers = require('./modules/user/resolvers');
const movieResolvers = require('./modules/movie/resolvers');
const commonResolvers = require('./modules/common/resolvers');

const resolvers = mergeResolvers([
  commonResolvers,
  userResolvers,
  movieResolvers
]);

module.exports = resolvers;
