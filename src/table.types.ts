/** 表格列定义。
 * @en Table column definition. */
export interface TableColumn {
  /** 字段名。
   * @en Field key. */
  key: string;
  /** 列标题。
   * @en Column title. */
  title: string;
  /** 列宽，任意 CSS 长度。
   * @en Column width as a CSS length. */
  width?: string;
  /**
   * 对齐方式。
   * @default 'left'
   * @en Text alignment.
   */
  align?: 'left' | 'center' | 'right';
  /** 单行省略。
   * @default false
   * @en Truncate content with an ellipsis. */
  ellipsis?: boolean;
}

/** 表格行数据。
 * @en Table row data. */
export type TableRow = Record<string, unknown>;

/** 表格属性。
 * @en Table props. */
export interface Props {
  /** 列定义。
   * @en Column definitions. */
  columns: TableColumn[];
  /** 行数据。
   * @en Row data. */
  rows: TableRow[];
  /** 行唯一字段，未设置时使用索引。
   * @en Row key field; falls back to the row index. */
  rowKey?: string;
  /**
   * 尺寸。
   * @default 'md'
   * @en Control size.
   */
  size?: 'sm' | 'md';
  /** 斑马纹。
   * @default false
   * @en Alternate row background. */
  striped?: boolean;
  /** 显示外边框。
   * @default false
   * @en Show outer borders. */
  bordered?: boolean;
  /** 加载中。
   * @default false
   * @en Whether data is loading. */
  loading?: boolean;
  /** 空数据文案。
   * @default 内置“暂无数据”（随 locale）
   * @en Text shown when there are no rows; defaults to the current locale text. */
  emptyText?: string;
}

/** 表格插槽。
 * @en Table slots. */
export interface Slots {
  /** 自定义单元格，scope 提供行、列、值与索引。
   * @en Custom cell with row, column, value and index scope. */
  cell: (scope: { row: TableRow; column: TableColumn; value: unknown; index: number }) => unknown;
  /** 自定义空状态。
   * @en Custom empty state. */
  empty: () => unknown;
}
