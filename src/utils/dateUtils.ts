import dayjs from 'dayjs';

/**
 * 安全地解析日期字符串
 * @param dateString 日期字符串
 * @returns dayjs对象或null
 */
export const safeParseDate = (dateString: string | null | undefined): dayjs.Dayjs | null => {
  if (!dateString) return null;
  
  try {
    const date = dayjs(dateString);
    return date.isValid() ? date : null;
  } catch (error) {
    console.error('Date parsing error:', error);
    return null;
  }
};

/**
 * 安全地格式化日期为字符串
 * @param dateString 日期字符串
 * @param format 格式化字符串
 * @returns 格式化后的日期字符串或'-'
 */
export const safeFormatDate = (
  dateString: string | null | undefined, 
  format: string = 'YYYY-MM-DD HH:mm:ss'
): string => {
  const date = safeParseDate(dateString);
  return date ? date.format(format) : '-';
};

/**
 * 验证日期字符串是否有效
 * @param dateString 日期字符串
 * @returns 是否有效
 */
export const isValidDate = (dateString: string | null | undefined): boolean => {
  return safeParseDate(dateString) !== null;
};

/**
 * 获取当前时间的ISO字符串
 * @returns ISO格式的当前时间字符串
 */
export const getCurrentISODate = (): string => {
  return new Date().toISOString();
};

/**
 * 将dayjs对象转换为ISO字符串
 * @param date dayjs对象
 * @returns ISO格式的日期字符串
 */
export const toISOString = (date: dayjs.Dayjs | null): string => {
  return date && date.isValid() ? date.toISOString() : getCurrentISODate();
};