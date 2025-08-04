import { isValidDate } from './dateUtils';

/**
 * 验证产品数据
 */
export interface ProductValidation {
  isValid: boolean;
  errors: string[];
}

/**
 * 验证产品对象
 * @param product 产品对象
 * @returns 验证结果
 */
export const validateProduct = (product: any): ProductValidation => {
  const errors: string[] = [];

  // 验证必填字段
  if (!product.name || typeof product.name !== 'string' || product.name.trim() === '') {
    errors.push('产品名称不能为空');
  }

  if (!product.category || typeof product.category !== 'string' || product.category.trim() === '') {
    errors.push('产品类别不能为空');
  }

  if (!product.status || !['active', 'inactive'].includes(product.status)) {
    errors.push('产品状态无效');
  }

  // 验证日期字段
  if (product.createdAt && !isValidDate(product.createdAt)) {
    errors.push('创建时间格式无效');
  }

  if (product.updatedAt && !isValidDate(product.updatedAt)) {
    errors.push('更新时间格式无效');
  }

  // 验证描述字段（可选）
  if (product.description && typeof product.description !== 'string') {
    errors.push('产品描述必须是字符串');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * 清理产品数据
 * @param product 原始产品数据
 * @returns 清理后的产品数据
 */
export const sanitizeProduct = (product: any): any => {
  return {
    id: product.id || Date.now().toString(),
    name: product.name ? product.name.trim() : '',
    category: product.category ? product.category.trim() : '',
    status: ['active', 'inactive'].includes(product.status) ? product.status : 'active',
    description: product.description ? product.description.trim() : '',
    createdAt: product.createdAt || new Date().toISOString(),
    updatedAt: product.updatedAt || new Date().toISOString(),
  };
};