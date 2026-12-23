export type HeatmapDevice = 'mobile' | 'tablet' | 'desktop'
export const SCROLL_DEPTH_MILESTONES = [25, 50, 75, 100] as const
export type HeatmapScrollDepth = (typeof SCROLL_DEPTH_MILESTONES)[number]
export type HeatmapInputEventType = 'page_view' | 'click' | 'scroll'

export type HeatmapEventInput = {
  event: HeatmapInputEventType
  path: string
  device: HeatmapDevice
  x?: number
  y?: number
  label?: string | null
  depth?: HeatmapScrollDepth
}

export type HeatmapEventRow = {
  event_type: HeatmapInputEventType
  path: string
  device: HeatmapDevice
  click_x: number | null
  click_y: number | null
  label: string | null
  scroll_depth?: number | null
  created_at: string
}
