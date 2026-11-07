/** 组件元信息，供文档生成器读取。 */
export const meta = {
  name: 'UTable',
  category: 'data',
  since: '0.1.0',
  i18n: {
    'zh-CN': {
      title: '数据表格',
      description: '轻量数据表格，支持列宽、对齐、省略、斑马纹、加载与空状态。',
    },
    'en-US': {
      title: 'Table',
      description:
        'Lightweight data table with column widths, alignment, truncation, striping, loading and empty states.',
    },
  },
} as const;
