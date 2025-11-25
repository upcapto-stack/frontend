# Employee Dashboard - Performance Notes

**Version:** 1.0.0  
**Last Updated:** 2024-01-20

---

## Caching Rules

### API Response Caching

**Strategy:** Client-side caching with TTL

**Implementation:**
- Use React Query (if available) with default staleTime: 5 minutes
- Or implement custom cache in `workforceApi.ts`
- Cache keys: `{endpoint}_{params}`

**Cache TTL:**
- Attendance data: 1 minute (real-time critical)
- Time entries: 30 seconds (real-time critical)
- Tasks: 2 minutes
- Leave balance: 5 minutes
- Payroll preview: 10 minutes (less frequently updated)
- Performance data: 5 minutes

**Invalidation:**
- On WebSocket events
- On user actions (check-in, timer start/stop, etc.)
- Manual refresh button

---

## React Query Defaults

If using `@tanstack/react-query`:

```typescript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
      retry: 1
    }
  }
})
```

---

## Socket Pooling

**Strategy:** Single WebSocket connection shared across all widgets

**Implementation:**
- `useWorkforceSocket` hook manages single connection
- All widgets subscribe to events on same socket
- Connection reused across widget mounts/unmounts

**Connection Management:**
- Auto-reconnect on disconnect
- Exponential backoff for reconnection
- Max reconnection attempts: 5
- Connection timeout: 20 seconds

---

## Virtualization Recommendations

### For 100k+ Users

**When to Virtualize:**
- Task lists > 50 items
- Notification lists > 100 items
- Attendance history > 30 days

**Libraries:**
- `react-window` or `react-virtualized` for lists
- Virtualize only visible items
- Estimate item height for smooth scrolling

**Example:**
```typescript
import { FixedSizeList } from 'react-window'

<FixedSizeList
  height={400}
  itemCount={tasks.length}
  itemSize={80}
  width="100%"
>
  {({ index, style }) => (
    <div style={style}>
      <TaskItem task={tasks[index]} />
    </div>
  )}
</FixedSizeList>
```

---

## Code Splitting

**Strategy:** Dynamic imports for all widgets

**Implementation:**
- WidgetRenderer uses `next/dynamic` for all widgets
- Each widget is a separate chunk
- Lazy load on widget mount

**Bundle Size:**
- Initial bundle: ~200KB (without widgets)
- Each widget: ~50-100KB
- Total with all widgets: ~600-800KB (but loaded on demand)

---

## Image Optimization

**Strategy:** Next.js Image component

**Implementation:**
- Use `next/image` for all images
- Lazy load images below fold
- Use WebP format when available
- Responsive images with srcset

---

## Memory Management

**Best Practices:**
- Cleanup WebSocket listeners on unmount
- Clear intervals/timeouts on unmount
- Unsubscribe from events on widget unmount
- Limit cached data size (max 100 items per cache key)

---

## Performance Monitoring

### Metrics to Track

1. **Page Load:**
   - Time to First Byte (TTFB)
   - First Contentful Paint (FCP)
   - Largest Contentful Paint (LCP)
   - Time to Interactive (TTI)

2. **Widget Load:**
   - Widget mount time
   - Data fetch time
   - Render time

3. **Real-time:**
   - WebSocket connection time
   - Event processing time
   - UI update time

4. **User Interactions:**
   - Check-in/out response time
   - Timer start/stop response time
   - Drag/drop operation time

### Tools

- Next.js Analytics
- Web Vitals
- React DevTools Profiler
- Chrome DevTools Performance

---

## Optimization Checklist

- [ ] All widgets use dynamic imports
- [ ] API responses cached appropriately
- [ ] WebSocket connection pooled
- [ ] Images optimized
- [ ] Long lists virtualized
- [ ] Unused code tree-shaken
- [ ] Bundle size analyzed
- [ ] Performance budgets set

---

## Production Recommendations

1. **CDN:** Serve static assets via CDN
2. **Caching:** Implement service worker for offline support
3. **Compression:** Enable gzip/brotli compression
4. **HTTP/2:** Use HTTP/2 for parallel requests
5. **Prefetching:** Prefetch widget data on hover
6. **Lazy Loading:** Load widgets below fold on scroll

---

**End of Performance Notes**

