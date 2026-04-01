/**
 * Builds the correct Jikan API URL for each sort option.
 * The /top/anime endpoint only accepts: ?filter=airing|upcoming|bypopularity|favorite
 * For other sorts (date, score asc, status filters) we use /anime endpoint.
 */
export function buildSortUrl(sortKey, pageNumber) {
  const page = pageNumber || 1;

  switch (sortKey) {
    case 'popularity':
      return `https://api.jikan.moe/v4/top/anime?filter=bypopularity&limit=25&page=${page}`;

    case 'score':
      // /top/anime default is already sorted by score descending
      return `https://api.jikan.moe/v4/top/anime?limit=25&page=${page}`;

    case 'scoreAsc':
      return `https://api.jikan.moe/v4/anime?order_by=score&sort=asc&limit=25&page=${page}`;

    case 'newest':
      return `https://api.jikan.moe/v4/anime?order_by=start_date&sort=desc&limit=25&page=${page}`;

    case 'oldest':
      return `https://api.jikan.moe/v4/anime?order_by=start_date&sort=asc&limit=25&page=${page}`;

    case 'airing':
      return `https://api.jikan.moe/v4/top/anime?filter=airing&limit=25&page=${page}`;

    case 'finished':
      return `https://api.jikan.moe/v4/anime?status=complete&order_by=score&sort=desc&limit=25&page=${page}`;

    default:
      return `https://api.jikan.moe/v4/top/anime?filter=bypopularity&limit=25&page=${page}`;
  }
}
