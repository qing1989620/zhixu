// 服务层入口——根据 USE_MOCK 开关自动切换数据来源
import { USE_MOCK } from '../config'

import * as mockGraph    from './mock/graphData'
import * as mockSocrates from './mock/socratesRules'
import * as apiGraph     from './api/graphApi'
import * as apiSocrates  from './api/llmApi'

export const graphService    = USE_MOCK ? mockGraph    : apiGraph
export const socratesService = USE_MOCK ? mockSocrates : apiSocrates
