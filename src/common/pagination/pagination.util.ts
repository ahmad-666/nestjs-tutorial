import { type Request } from 'express';
import { type Pagination } from './pagination.types.js';
import { PaginationDTO } from './pagination.dto.js';

const paginate = (
  request: Request,
  paginationDTO: PaginationDTO,
  totalCount: number,
): Pagination => {
  const {
    protocol,
    headers: { host },
    url,
  } = request;
  const { page, pageSize } = paginationDTO;
  const baseURL = `${protocol}://${host}/`;
  const newURL = new URL(url, baseURL);
  const newFormattedURL = `${newURL.origin}${newURL.pathname}`;
  const totalPages = Math.ceil(totalCount / pageSize);
  const nextPage = page !== totalPages ? page + 1 : page;
  const prevPage = page !== 1 ? page - 1 : page;
  return {
    meta: {
      currentPage: page,
      itemsPerPage: pageSize,
      totalPages,
      totalItems: totalCount,
    },
    links: {
      first: `${newFormattedURL}?page=1&pageSize=${pageSize}`,
      last: `${newFormattedURL}?page=${totalPages}&pageSize=${pageSize}`,
      previous: `${newFormattedURL}?page=${prevPage}&pageSize=${pageSize}`,
      next: `${newFormattedURL}?page=${nextPage}&pageSize=${pageSize}`,
      current: `${newFormattedURL}?page=${page}&pageSize=${pageSize}`,
    },
  };
};

export default paginate;
