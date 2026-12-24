type UsePaginationProps = {
    total: number;
    pageSize: number;
    current: number;
    siblingCount?: number;
  };
  
  export const DOTS = "...";
  
  export function usePagination({
    total,
    pageSize,
    current,
    siblingCount = 1,
  }: UsePaginationProps) {
    const totalPageCount = Math.ceil(total / pageSize);
  
    const range = (start: number, end: number) =>
      Array.from({ length: end - start + 1 }, (_, i) => i + start);
  
    if (totalPageCount <= 1) return [];
  
    const totalPageNumbers = siblingCount + 5;
  
    if (totalPageNumbers >= totalPageCount) {
      return range(1, totalPageCount);
    }
  
    const leftSibling = Math.max(current - siblingCount, 1);
    const rightSibling = Math.min(current + siblingCount, totalPageCount);
  
    const showLeftDots = leftSibling > 2;
    const showRightDots = rightSibling < totalPageCount - 1;
  
    if (!showLeftDots && showRightDots) {
      return [...range(1, 3 + siblingCount * 2), DOTS, totalPageCount];
    }
  
    if (showLeftDots && !showRightDots) {
      return [1, DOTS, ...range(totalPageCount - (3 + siblingCount * 2) + 1, totalPageCount)];
    }
  
    return [1, DOTS, ...range(leftSibling, rightSibling), DOTS, totalPageCount];
  }
  