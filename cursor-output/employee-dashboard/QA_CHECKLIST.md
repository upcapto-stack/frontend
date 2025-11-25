# Employee Dashboard - QA Checklist

**Version:** 1.0.0  
**Last Updated:** 2024-01-20

---

## Acceptance Criteria

### Widget Functionality

#### Check-In Widget
- [ ] Check-in button works and records GPS location
- [ ] Check-out button works
- [ ] Roster validation displays correctly
- [ ] Real-time status updates via WebSocket
- [ ] Location error handling works
- [ ] Optimistic UI updates correctly

#### Active Timer Widget
- [ ] Start timer button works
- [ ] Stop timer button works
- [ ] Elapsed time updates in real-time
- [ ] Task/project association works
- [ ] Real-time updates via WebSocket
- [ ] Timer persists across page refreshes

#### Today's Tasks Widget
- [ ] Task list displays correctly
- [ ] Quick accept action works
- [ ] Quick start timer integration works
- [ ] Priority badges display correctly
- [ ] Real-time task updates via WebSocket
- [ ] Task filtering works

#### Payroll Preview Widget
- [ ] Payroll preview displays correctly
- [ ] Deductions breakdown shows
- [ ] Real-time updates via WebSocket
- [ ] Currency formatting correct

#### Leave Balance Widget
- [ ] Leave balance displays correctly
- [ ] Quick apply action works
- [ ] Real-time balance updates via WebSocket

#### Notifications Widget
- [ ] Notifications display correctly
- [ ] Real-time notifications work
- [ ] Mark as read functionality works

#### Performance Mini Card
- [ ] Performance score displays
- [ ] Goals list shows correctly
- [ ] Real-time updates work

#### My Profile Quick
- [ ] Profile info displays correctly
- [ ] Avatar shows
- [ ] Quick actions work

---

### Layout & Drag/Drop

- [ ] Widgets can be dragged and reordered
- [ ] Widgets can be resized
- [ ] Layout persists in localStorage
- [ ] Layout syncs with tenant config (if available)
- [ ] Responsive layout works (lg/md/sm breakpoints)
- [ ] Reset layout button works

---

### Widget Visibility

- [ ] Hide widget button works
- [ ] Show widget button works
- [ ] Hidden widgets persist in localStorage
- [ ] Widget visibility respects permissions

---

### Real-time Updates

- [ ] WebSocket connection establishes
- [ ] Real-time indicators show connection status
- [ ] Events update widgets correctly
- [ ] Reconnection works on disconnect
- [ ] Graceful degradation when WebSocket unavailable

---

### Error Handling

- [ ] Widget error boundaries catch errors
- [ ] API errors display user-friendly messages
- [ ] Network errors handled gracefully
- [ ] Loading states show correctly
- [ ] Skeleton UI displays during loading

---

### Performance

- [ ] Initial page load < 3 seconds
- [ ] Widgets load on demand (code splitting)
- [ ] No memory leaks on widget unmount
- [ ] Smooth drag/drop animations
- [ ] No layout shift on widget load

---

### Accessibility

- [ ] Keyboard navigation works
- [ ] Screen reader compatible
- [ ] ARIA labels present
- [ ] Focus management correct
- [ ] Color contrast meets WCAG AA

---

### Browser Compatibility

- [ ] Chrome/Edge (latest) ✅
- [ ] Firefox (latest) ✅
- [ ] Safari (latest) ✅
- [ ] Mobile browsers (iOS Safari, Chrome Mobile) ✅

---

### Security

- [ ] Authentication required
- [ ] Role-based access control works
- [ ] API calls include auth tokens
- [ ] WebSocket authentication works
- [ ] No sensitive data in localStorage

---

## Load Testing Plan

### Scenarios

1. **100 Concurrent Users:**
   - All widgets loading
   - Real-time updates active
   - Drag/drop operations

2. **1000 Concurrent Users:**
   - Dashboard load time
   - WebSocket connection stability
   - API response times

3. **100k Users (Production):**
   - Database query optimization
   - WebSocket server capacity
   - CDN caching effectiveness

### Metrics to Monitor

- Page load time
- Time to interactive (TTI)
- First contentful paint (FCP)
- WebSocket connection time
- API response times
- Error rates
- Memory usage

---

## Test Data Requirements

### Employee Test Accounts

- Employee with full permissions
- Employee with limited permissions
- Employee with no active tasks
- Employee with many tasks
- Employee with pending leave applications

### Test Scenarios

- Check-in without roster
- Check-in with roster
- Timer running for > 8 hours
- Multiple tasks assigned
- Leave balance at 0
- Payroll preview with deductions

---

## Regression Testing

### Areas to Test

- [ ] Existing SuperAdmin dashboard unchanged
- [ ] Existing Tenant/Admin dashboard unchanged
- [ ] Other role dashboards unaffected
- [ ] Navigation still works
- [ ] Authentication flow unchanged
- [ ] Existing widgets still work

---

## Known Issues

1. ⚠️ Some widgets are placeholders (see CHANGES.md)
2. ⚠️ Backend APIs not implemented (see api-contract-workforce.json)
3. ⚠️ WebSocket server not implemented (see events-contract.json)
4. ⚠️ Tests not implemented (see CHANGES.md)

---

**End of QA Checklist**

