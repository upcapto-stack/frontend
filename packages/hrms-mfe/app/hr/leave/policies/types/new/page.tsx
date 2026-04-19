import { redirect } from 'next/navigation'

/** Create flow lives at …/types/new/edit (dynamic [id]/edit route). */
export default function LeaveTypeNewPage() {
  redirect('/hr/leave/policies/types/new/edit')
}
