export function ExecutionTrace() {
  return <div className="agent-trace"><strong>问题分类 → 知识检索 → 大模型</strong><ol><li>识别意图：差旅制度咨询 <small>42 ms</small></li><li>命中知识库：3 条片段 <small>96 ms</small></li><li>生成引用回答 <small>184 ms</small></li></ol></div>;
}
